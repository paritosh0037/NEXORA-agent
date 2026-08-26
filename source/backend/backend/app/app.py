"""
FastAPI application for the OpenEnv Email Triage environment.
HF Spaces entrypoint — exposes the OpenEnv interface (reset/step/state)
plus task listing, baseline agent, and run history endpoints.
"""

from __future__ import annotations

from dotenv import load_dotenv
load_dotenv()


import uuid
import os
from datetime import datetime, timezone
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from env.models import (
    Action, BaselineRequest, BaselineResult, EnvState,
    Observation, OpenAIBaselineRequest, ApiKeyRequest, ApiKeysStatus,
    ResetRequest, RunHistoryEntry, StepRecord,
    StepRequest, StepResult, TaskMeta,
)
from env.environment import EmailTriageEnv
from tasks import get_task_list, get_task, TASKS
from scripts.run_baseline import run_baseline, parse_agent_response, build_task_prompt, build_email_prompt


# ── App Setup ─────────────────────────────────────────────────────────────────

app = FastAPI(
    title="OpenEnv Email Triage",
    description=(
        "Enterprise Email Triage environment built on the OpenEnv standard. "
        "Train AI agents to classify, prioritize, route, and respond to emails."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS — allow all origins for development / Expo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Global State ──────────────────────────────────────────────────────────────
# In production you'd use Redis or a database; for this demo, in-memory is fine.

env = EmailTriageEnv()
run_history: list[RunHistoryEntry] = []
session_api_keys: dict[str, str] = {}  # In-memory API key store for frontend submissions


# ── Health Check ──────────────────────────────────────────────────────────────

@app.get("/", tags=["Health"])
async def health_check():
    return {
        "status": "ok",
        "service": "OpenEnv Email Triage",
        "version": "1.1.0",
        "endpoints": {
            "tasks": "GET /tasks",
            "reset": "POST /reset",
            "step": "POST /step",
            "state": "GET /state",
            "history": "GET /history",
            "baseline": "POST /run-baseline",
            "api_keys_status": "GET /api-keys/status",
            "set_api_key": "POST /api-keys",
            "docs": "GET /docs",
        },
    }


# ── GET /tasks ────────────────────────────────────────────────────────────────

@app.get("/tasks", response_model=list[TaskMeta], tags=["Tasks"])
async def list_tasks():
    """List all available triage tasks with metadata."""
    return get_task_list()


@app.get("/tasks/{task_id}", response_model=TaskMeta, tags=["Tasks"])
async def get_task_detail(task_id: str):
    """Get details for a specific task."""
    task = get_task(task_id)
    if not task:
        raise HTTPException(status_code=404, detail=f"Task '{task_id}' not found")
    return task


# ── POST /reset ──────────────────────────────────────────────────────────────

@app.post("/reset", response_model=Observation, tags=["OpenEnv"])
async def reset_env(request: ResetRequest):
    """
    Reset the environment for a new episode.
    Returns the initial observation with the first email to triage.
    """
    try:
        observation = env.reset(request.task_id)
        return observation
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


# ── POST /step ───────────────────────────────────────────────────────────────

@app.post("/step", response_model=StepResult, tags=["OpenEnv"])
async def step_env(request: StepRequest):
    """
    Submit an action for the current email and advance to the next.
    Returns the step result with observation, reward, done flag, and feedback.
    """
    try:
        result = env.step(request.action)

        # If episode is done, save to history
        if result.done:
            state = env.state()
            entry = RunHistoryEntry(
                run_id=env.run_id,
                task_id=state.task_id,
                task_name=state.task_name,
                difficulty=state.difficulty,
                score=state.average_reward,
                total_steps=state.total_steps,
                completed_at=datetime.now(timezone.utc).isoformat(),
                steps=state.history,
            )
            run_history.insert(0, entry)  # Most recent first

            # Keep only last 50 runs
            if len(run_history) > 50:
                run_history.pop()

        return result
    except RuntimeError as e:
        raise HTTPException(status_code=400, detail=str(e))


# ── GET /state ───────────────────────────────────────────────────────────────

@app.get("/state", response_model=EnvState, tags=["OpenEnv"])
async def get_state():
    """
    Get the current environment state including step history and cumulative reward.
    """
    try:
        return env.state()
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# ── POST /run-baseline ──────────────────────────────────────────────────────

@app.post("/run-baseline", tags=["Baseline"])
async def run_baseline_endpoint(request: BaselineRequest):
    """
    Run the baseline AI agent on one or all tasks.
    Uses HF_TOKEN or OPENAI_API_KEY environment variable.
    """
    try:
        results = await run_baseline(task_id=request.task_id)

        # Save baseline runs to history
        for r in results:
            entry = RunHistoryEntry(
                run_id=f"baseline-{uuid.uuid4().hex[:6]}",
                task_id=r["task_id"],
                task_name=r["task_name"],
                difficulty=TASKS[r["task_id"]].difficulty,
                score=r["score"],
                total_steps=r["total_steps"],
                completed_at=datetime.now(timezone.utc).isoformat(),
                agent_provider="openai",
                agent_model="baseline",
                steps=[
                    StepRecord(
                        step=s["step"],
                        email_id="",
                        email_subject=s["email_subject"],
                        action=s["action"],
                        reward=s["reward"],
                        feedback=s.get("feedback", {}),
                    )
                    for s in r["steps"]
                ],
            )
            run_history.insert(0, entry)

        return {"status": "success", "results": results}
    except RuntimeError as e:
        raise HTTPException(status_code=400, detail=str(e))


# ── API Key Management ──────────────────────────────────────────────────────

@app.post("/api-keys", tags=["Config"])
async def set_api_key(request: ApiKeyRequest):
    """
    Set an API key for a provider (openai or gemini) for this session.
    Keys are stored in-memory only and cleared on server restart.
    """
    provider = request.provider.lower()
    if provider not in ("openai", "gemini"):
        raise HTTPException(status_code=400, detail=f"Unknown provider: {provider}. Use 'openai' or 'gemini'.")

    session_api_keys[provider] = request.api_key

    # Also set in environment for downstream modules
    if provider == "openai":
        os.environ["OPENAI_API_KEY"] = request.api_key
    elif provider == "gemini":
        os.environ["GEMINI_API_KEY"] = request.api_key

    return {"status": "ok", "provider": provider, "message": f"{provider} API key configured for this session."}


@app.get("/api-keys/status", response_model=ApiKeysStatus, tags=["Config"])
async def api_keys_status():
    """
    Check which API keys are configured (from .env or session).
    Does NOT reveal the actual key values.
    """
    return ApiKeysStatus(
        gemini=bool(session_api_keys.get("gemini") or os.environ.get("GEMINI_API_KEY")),
        openai=bool(session_api_keys.get("openai") or os.environ.get("OPENAI_API_KEY")),
    )


# ── GET /history ─────────────────────────────────────────────────────────────

@app.get("/history", response_model=list[RunHistoryEntry], tags=["History"])
async def get_history(task_id: Optional[str] = None, limit: int = 20):
    """
    Get past run history. Optionally filter by task_id.
    """
    filtered = run_history
    if task_id:
        filtered = [r for r in run_history if r.task_id == task_id]
    return filtered[:limit]


# ── DELETE /history ──────────────────────────────────────────────────────────

@app.delete("/history", tags=["History"])
async def clear_history():
    """Clear all run history."""
    run_history.clear()
    return {"status": "cleared"}

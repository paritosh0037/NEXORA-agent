"""
Baseline inference script — runs a model across all tasks and reports scores.
Uses the OpenAI-compatible API client (works with HF Serverless, OpenAI, etc.)

Usage:
    export HF_TOKEN="hf_your_token_here"
    python -m scripts.run_baseline

    # Or with OpenAI directly:
    export OPENAI_API_KEY="sk-..."
    python -m scripts.run_baseline
"""

import asyncio
import json
import os
import sys

from env.models import Action, SpamClass, Priority, Department, Sentiment
from env.environment import EmailTriageEnv
from tasks import TASKS


SYSTEM_PROMPT = """You are an expert enterprise email triage agent. Your job is to analyze incoming emails and make triage decisions.

You must respond with a JSON object containing ONLY the relevant fields for the current task. Do not include any other text.

Available fields and their valid values:
- "classify": "spam" or "not_spam"
- "priority": "low", "medium", "high", or "critical"
- "route_to": "engineering", "sales", "support", "legal", "hr", "finance", or "marketing"
- "sentiment": "positive", "neutral", "negative", or "urgent"
- "reply_summary": A brief 1-2 sentence reply summary (only if the email needs a response)
- "flag_compliance": true or false (whether the email involves legal/regulatory/compliance issues)

Respond ONLY with valid JSON. No markdown, no explanation."""


def build_task_prompt(task_id: str) -> str:
    """Build task-specific instructions."""
    task = TASKS[task_id]
    fields = ", ".join(task.action_fields)
    return f"""TASK: {task.name}
DIFFICULTY: {task.difficulty.value}
OBJECTIVE: {task.objective}
REQUIRED FIELDS: {fields}

Respond with a JSON object containing ONLY these fields: {fields}"""


def build_email_prompt(email_dict: dict) -> str:
    """Format an email observation into a prompt."""
    e = email_dict
    parts = [
        f"FROM: {e['sender']}",
        f"TO: {e['recipient']}",
        f"SUBJECT: {e['subject']}",
        f"DATE: {e['timestamp']}",
        f"ATTACHMENTS: {'Yes' if e.get('has_attachment') else 'No'}",
        f"REPLY: {'Yes (thread length: ' + str(e.get('thread_length', 1)) + ')' if e.get('is_reply') else 'No'}",
    ]
    if e.get("cc"):
        parts.append(f"CC: {', '.join(e['cc'])}")
    parts.append(f"\nBODY:\n{e['body']}")
    return "\n".join(parts)


def parse_agent_response(response_text: str, task_id: str) -> Action:
    """Parse the agent's JSON response into an Action model."""
    text = response_text.strip()
    if text.startswith("```"):
        lines = text.split("\n")
        lines = [l for l in lines if not l.strip().startswith("```")]
        text = "\n".join(lines)

    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        return Action()

    action_kwargs = {}

    if "classify" in data:
        try:
            action_kwargs["classify"] = SpamClass(data["classify"])
        except ValueError:
            pass

    if "priority" in data:
        try:
            action_kwargs["priority"] = Priority(data["priority"])
        except ValueError:
            pass

    if "route_to" in data:
        try:
            action_kwargs["route_to"] = Department(data["route_to"])
        except ValueError:
            pass

    if "sentiment" in data:
        try:
            action_kwargs["sentiment"] = Sentiment(data["sentiment"])
        except ValueError:
            pass

    if "reply_summary" in data and isinstance(data["reply_summary"], str):
        action_kwargs["reply_summary"] = data["reply_summary"]

    if "flag_compliance" in data and isinstance(data["flag_compliance"], bool):
        action_kwargs["flag_compliance"] = data["flag_compliance"]

    return Action(**action_kwargs)


async def run_baseline(task_id=None, model=None):
    """Run baseline inference across one or all tasks."""
    key = os.environ.get("HF_TOKEN") or os.environ.get("OPENAI_API_KEY")
    if not key:
        print("Error: Please set HF_TOKEN or OPENAI_API_KEY environment variable.")
        sys.exit(1)

    try:
        from openai import AsyncOpenAI
    except ImportError:
        print("Error: openai package required. Install with: pip install openai")
        sys.exit(1)

    # Determine model and base URL
    if model is None:
        model = os.environ.get("MODEL_NAME", "Qwen/Qwen2.5-72B-Instruct")
        if not os.environ.get("HF_TOKEN") and os.environ.get("OPENAI_API_KEY") and not os.environ.get("MODEL_NAME"):
            model = "gpt-4o"

    client_kwargs = {"api_key": key}
    if os.environ.get("HF_TOKEN") == key:
        client_kwargs["base_url"] = "https://api-inference.huggingface.co/v1/"

    client = AsyncOpenAI(**client_kwargs)

    task_ids = [task_id] if task_id else list(TASKS.keys())
    results = []

    for tid in task_ids:
        env = EmailTriageEnv()
        obs = env.reset(tid)
        task_prompt = build_task_prompt(tid)
        steps = []

        while not obs.done:
            email_prompt = build_email_prompt(obs.current_email.model_dump())
            user_message = f"{task_prompt}\n\n---\n\nEMAIL TO TRIAGE:\n{email_prompt}"

            try:
                response = await client.chat.completions.create(
                    model=model,
                    messages=[
                        {"role": "system", "content": SYSTEM_PROMPT},
                        {"role": "user", "content": user_message},
                    ],
                    temperature=0.0,
                    max_tokens=300,
                )
                agent_text = response.choices[0].message.content or "{}"
            except Exception as e:
                agent_text = "{}"
                print(f"API error: {e}")

            action = parse_agent_response(agent_text, tid)
            step_result = env.step(action)

            steps.append({
                "step": len(steps) + 1,
                "email_subject": obs.current_email.subject if obs.current_email else "",
                "action": action.model_dump(exclude_none=True),
                "reward": step_result.reward,
                "feedback": step_result.info.get("feedback", {}),
            })

            obs = step_result.observation

        final_score = env.get_final_score()
        results.append({
            "task_id": tid,
            "task_name": TASKS[tid].name,
            "score": final_score,
            "total_steps": len(steps),
            "steps": steps,
        })

    return results


async def main():
    model = os.environ.get("MODEL_NAME", None)
    if not os.environ.get("HF_TOKEN") and not os.environ.get("OPENAI_API_KEY"):
        print("Error: Please set HF_TOKEN environment variable (or OPENAI_API_KEY) before running.")
        sys.exit(1)

    if model is None:
        model = "Qwen/Qwen2.5-72B-Instruct"
        if not os.environ.get("HF_TOKEN") and os.environ.get("OPENAI_API_KEY"):
            model = "gpt-4o"

    print(f"Starting OpenEnv Inference Baseline...")
    print(f"Using model: {model}")
    print("-" * 50)

    results = await run_baseline(model=model)

    total_score = 0.0

    print("\n--- BASELINE RESULTS ---")
    for r in results:
        print(f"Task: {r['task_name']} ({r['task_id']})")
        print(f"Score: {r['score']:.2f}")
        print(f"Steps taken: {r['total_steps']}")
        print("-")
        total_score += r['score']

    print("------------------------")
    avg_score = total_score / len(results) if results else 0
    print(f"AVERAGE REPRODUCIBLE SCORE: {avg_score:.2f}")


if __name__ == "__main__":
    asyncio.run(main())

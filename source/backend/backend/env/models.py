"""
Pydantic data models for the OpenEnv Email Triage environment.
Defines the complete data contract for observations, actions, rewards, and state.
"""

from __future__ import annotations

from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field


# ── Enums ──────────────────────────────────────────────────────────────────────

class SpamClass(str, Enum):
    SPAM = "spam"
    NOT_SPAM = "not_spam"


class Priority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class Department(str, Enum):
    ENGINEERING = "engineering"
    SALES = "sales"
    SUPPORT = "support"
    LEGAL = "legal"
    HR = "hr"
    FINANCE = "finance"
    MARKETING = "marketing"


class Sentiment(str, Enum):
    POSITIVE = "positive"
    NEUTRAL = "neutral"
    NEGATIVE = "negative"
    URGENT = "urgent"


class TaskDifficulty(str, Enum):
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"


# ── Email Model ────────────────────────────────────────────────────────────────

class Email(BaseModel):
    """Represents a single email in the triage queue."""
    id: str
    sender: str
    sender_domain: str
    recipient: str
    subject: str
    body: str
    timestamp: str
    has_attachment: bool = False
    is_reply: bool = False
    thread_length: int = 1
    cc: list[str] = Field(default_factory=list)
    labels: list[str] = Field(default_factory=list)


# ── Ground Truth (internal, never exposed to agent) ────────────────────────────

class EmailGroundTruth(BaseModel):
    """The correct triage decision for an email. Used by the grader."""
    email_id: str
    is_spam: bool
    priority: Priority
    department: Department
    sentiment: Sentiment
    requires_reply: bool = True
    compliance_flag: bool = False
    key_topics: list[str] = Field(default_factory=list)
    ideal_reply_keywords: list[str] = Field(default_factory=list)


# ── Action Model ───────────────────────────────────────────────────────────────

class Action(BaseModel):
    """The action submitted by the agent for the current email."""
    classify: Optional[SpamClass] = None
    priority: Optional[Priority] = None
    route_to: Optional[Department] = None
    sentiment: Optional[Sentiment] = None
    reply_summary: Optional[str] = None
    flag_compliance: Optional[bool] = None
    confidence: Optional[float] = Field(None, ge=0.0, le=1.0)


# ── Observation Model ─────────────────────────────────────────────────────────

class Observation(BaseModel):
    """What the agent sees at each step."""
    current_email: Optional[Email] = None
    step: int
    total_steps: int
    task_id: str
    task_name: str
    difficulty: TaskDifficulty
    done: bool
    cumulative_reward: float = 0.0


# ── Step Result ────────────────────────────────────────────────────────────────

class StepResult(BaseModel):
    """Returned from step() — the full result of taking an action."""
    observation: Observation
    reward: float = Field(..., ge=-0.1, le=1.0)
    done: bool
    info: dict = Field(default_factory=dict)


# ── Environment State ─────────────────────────────────────────────────────────

class EnvState(BaseModel):
    """Full environment state — returned by state()."""
    task_id: str
    task_name: str
    difficulty: TaskDifficulty
    current_step: int
    total_steps: int
    cumulative_reward: float
    average_reward: float
    done: bool
    history: list[StepRecord] = Field(default_factory=list)


class StepRecord(BaseModel):
    """A single step record stored in history."""
    step: int
    email_id: str
    email_subject: str
    action: dict
    reward: float
    feedback: dict = Field(default_factory=dict)


# Fix forward reference
EnvState.model_rebuild()


# ── Task Metadata ─────────────────────────────────────────────────────────────

class TaskMeta(BaseModel):
    """Metadata for a task — shown in task listings."""
    id: str
    name: str
    difficulty: TaskDifficulty
    description: str
    objective: str
    total_steps: int
    action_fields: list[str]
    best_possible_score: float = 1.0


# ── API Request/Response ──────────────────────────────────────────────────────

class ResetRequest(BaseModel):
    task_id: str


class StepRequest(BaseModel):
    action: Action


class BaselineRequest(BaseModel):
    task_id: Optional[str] = None  # None = run all tasks


class OpenAIBaselineRequest(BaseModel):
    task_id: Optional[str] = None  # None = run all tasks
    model: str = "gpt-4o"  # Default to GPT-4o


class ApiKeyRequest(BaseModel):
    provider: str  # "openai" or "gemini"
    api_key: str


class ApiKeysStatus(BaseModel):
    gemini: bool = False
    openai: bool = False


class BaselineResult(BaseModel):
    task_id: str
    task_name: str
    score: float
    steps: list[dict]
    total_steps: int


class RunHistoryEntry(BaseModel):
    run_id: str
    task_id: str
    task_name: str
    difficulty: TaskDifficulty
    score: float
    total_steps: int
    completed_at: str
    agent_provider: str = "gemini"  # "gemini" or "openai"
    agent_model: str = "gemini-2.0-flash"  # model name used
    steps: list[StepRecord] = Field(default_factory=list)

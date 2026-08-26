"""
Tasks package — task definitions, email datasets, and ground truth mappings.
"""

from tasks.task_easy import EASY_TASK, EASY_EMAILS, EASY_GROUND_TRUTH
from tasks.task_medium import MEDIUM_TASK, MEDIUM_EMAILS, MEDIUM_GROUND_TRUTH
from tasks.task_hard import HARD_TASK, HARD_EMAILS, HARD_GROUND_TRUTH

from env.models import TaskMeta


# ── Task Registry ─────────────────────────────────────────────────────────────

TASKS: dict[str, TaskMeta] = {
    "easy_spam_filter": EASY_TASK,
    "medium_priority_route": MEDIUM_TASK,
    "hard_full_triage": HARD_TASK,
}


# ── Data Mapping ──────────────────────────────────────────────────────────────

TASK_EMAILS = {
    "easy_spam_filter": EASY_EMAILS,
    "medium_priority_route": MEDIUM_EMAILS,
    "hard_full_triage": HARD_EMAILS,
}

TASK_GROUND_TRUTH = {
    "easy_spam_filter": {gt.email_id: gt for gt in EASY_GROUND_TRUTH},
    "medium_priority_route": {gt.email_id: gt for gt in MEDIUM_GROUND_TRUTH},
    "hard_full_triage": {gt.email_id: gt for gt in HARD_GROUND_TRUTH},
}


def get_task_list() -> list[TaskMeta]:
    """Return all available tasks."""
    return list(TASKS.values())


def get_task(task_id: str) -> TaskMeta | None:
    """Get a specific task by ID."""
    return TASKS.get(task_id)

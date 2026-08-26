"""
Internal state representation for the OpenEnv Email Triage environment.
Encapsulates all mutable state for a single episode.
"""

from __future__ import annotations

from typing import Optional

from env.models import (
    Email, EmailGroundTruth, StepRecord, TaskMeta, TaskDifficulty,
)


class EnvironmentState:
    """
    Internal mutable state for a single episode.
    Tracks the current task, emails, step index, reward accumulation, and history.
    """

    def __init__(self):
        self.task: Optional[TaskMeta] = None
        self.emails: list[Email] = []
        self.ground_truth: dict[str, EmailGroundTruth] = {}
        self.current_step: int = 0
        self.done: bool = True
        self.cumulative_reward: float = 0.0
        self.history: list[StepRecord] = []
        self.run_id: str = ""

    def reset(
        self,
        task: TaskMeta,
        emails: list[Email],
        ground_truth: dict[str, EmailGroundTruth],
        run_id: str,
    ) -> None:
        """Reset state for a new episode."""
        self.task = task
        self.emails = list(emails)
        self.ground_truth = ground_truth
        self.current_step = 0
        self.done = False
        self.cumulative_reward = 0.0
        self.history = []
        self.run_id = run_id

    def advance(self) -> None:
        """Move to the next step; mark done if all emails processed."""
        self.current_step += 1
        if self.current_step >= len(self.emails):
            self.done = True

    def add_reward(self, reward: float) -> None:
        self.cumulative_reward += reward

    def record_step(self, record: StepRecord) -> None:
        self.history.append(record)

    @property
    def current_email(self) -> Optional[Email]:
        if not self.done and self.current_step < len(self.emails):
            return self.emails[self.current_step]
        return None

    @property
    def total_steps(self) -> int:
        return len(self.emails)

    @property
    def average_reward(self) -> float:
        if self.current_step == 0:
            return 0.0
        return round(self.cumulative_reward / self.current_step, 4)

    @property
    def is_active(self) -> bool:
        return self.task is not None and not self.done

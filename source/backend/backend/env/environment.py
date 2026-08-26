"""
OpenEnv Email Triage Environment.
Implements the standard reset() / step() / state() interface.
"""

from __future__ import annotations

import uuid
from typing import Optional

from env.models import (
    Action, EnvState, Observation, StepRecord, StepResult,
    TaskDifficulty, TaskMeta,
)
from env.state import EnvironmentState
from graders.base_grader import grade_action
from tasks import TASKS, TASK_EMAILS, TASK_GROUND_TRUTH


class EmailTriageEnv:
    """
    OpenEnv-compliant email triage environment.
    
    Lifecycle:
        1. reset(task_id) → Observation  (start a new episode)
        2. step(action)   → StepResult   (submit action, get reward)
        3. state()        → EnvState     (inspect current state)
    """

    def __init__(self):
        self._state = EnvironmentState()

    # ── reset() ───────────────────────────────────────────────────────────────

    def reset(self, task_id: str) -> Observation:
        """
        Initialize environment for a new episode with the given task.
        Returns the initial observation (first email to triage).
        """
        if task_id not in TASKS:
            raise ValueError(f"Unknown task: {task_id}. Available: {list(TASKS.keys())}")

        self._state.reset(
            task=TASKS[task_id],
            emails=TASK_EMAILS[task_id],
            ground_truth=TASK_GROUND_TRUTH[task_id],
            run_id=str(uuid.uuid4())[:8],
        )

        return self._make_observation()

    # ── step() ────────────────────────────────────────────────────────────────

    def step(self, action: Action) -> StepResult:
        """
        Execute an action on the current email and advance to the next.
        Returns StepResult with observation, reward, done flag, and info.
        """
        if self._state.done:
            raise RuntimeError("Episode is done. Call reset() to start a new episode.")
        if self._state.task is None:
            raise RuntimeError("No task loaded. Call reset() first.")

        # Get current email and its ground truth
        current_email = self._state.current_email
        truth = self._state.ground_truth.get(current_email.id)

        if truth is None:
            raise RuntimeError(f"No ground truth for email {current_email.id}")

        # Grade the action
        reward, feedback = grade_action(self._state.task.id, action, truth)
        self._state.add_reward(reward)

        # Record step
        step_record = StepRecord(
            step=self._state.current_step + 1,
            email_id=current_email.id,
            email_subject=current_email.subject,
            action=action.model_dump(exclude_none=True),
            reward=round(reward, 4),
            feedback=feedback,
        )
        self._state.record_step(step_record)

        # Advance step
        self._state.advance()

        # Build step result
        observation = self._make_observation()
        info = {
            "step_reward": round(reward, 4),
            "feedback": feedback,
            "cumulative_reward": round(self._state.cumulative_reward, 4),
            "average_reward": self._state.average_reward,
            "run_id": self._state.run_id,
        }

        return StepResult(
            observation=observation,
            reward=round(reward, 4),
            done=self._state.done,
            info=info,
        )

    # ── state() ───────────────────────────────────────────────────────────────

    def state(self) -> EnvState:
        """
        Return the full current state of the environment.
        """
        return EnvState(
            task_id=self._state.task.id if self._state.task else "",
            task_name=self._state.task.name if self._state.task else "",
            difficulty=self._state.task.difficulty if self._state.task else TaskDifficulty.EASY,
            current_step=self._state.current_step,
            total_steps=self._state.total_steps,
            cumulative_reward=round(self._state.cumulative_reward, 4),
            average_reward=self._state.average_reward,
            done=self._state.done,
            history=self._state.history,
        )

    # ── Helpers ───────────────────────────────────────────────────────────────

    def _make_observation(self) -> Observation:
        """Build an observation for the current step."""
        current_email = self._state.current_email

        return Observation(
            current_email=current_email,
            step=self._state.current_step + (0 if self._state.done else 1),
            total_steps=self._state.total_steps,
            task_id=self._state.task.id if self._state.task else "",
            task_name=self._state.task.name if self._state.task else "",
            difficulty=self._state.task.difficulty if self._state.task else TaskDifficulty.EASY,
            done=self._state.done,
            cumulative_reward=round(self._state.cumulative_reward, 4),
        )

    @property
    def is_active(self) -> bool:
        """Whether an episode is currently active."""
        return self._state.is_active

    @property
    def run_id(self) -> str:
        return self._state.run_id

    def get_final_score(self) -> float:
        """Get the final normalized score (average reward across all steps)."""
        return self._state.average_reward

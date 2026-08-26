"""
Tests for the OpenEnv Email Triage environment.
Validates reset/step/state lifecycle, grading, and edge cases.
"""

import sys
import os

# Ensure backend root is on the path
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))

from env.environment import EmailTriageEnv
from env.models import Action, SpamClass, Priority, Department, Sentiment


def test_reset_returns_observation():
    """reset() should return an Observation with the first email."""
    env = EmailTriageEnv()
    obs = env.reset("easy_spam_filter")

    assert obs.task_id == "easy_spam_filter"
    assert obs.step == 1
    assert obs.total_steps == 5
    assert obs.done is False
    assert obs.current_email is not None
    assert obs.current_email.id == "easy_01"
    print("✅ test_reset_returns_observation PASSED")


def test_step_returns_result():
    """step() should return StepResult with reward and next observation."""
    env = EmailTriageEnv()
    env.reset("easy_spam_filter")

    action = Action(classify=SpamClass.NOT_SPAM)
    result = env.step(action)

    assert result.reward >= 0.0
    assert result.done is False
    assert result.observation.step == 2
    print("✅ test_step_returns_result PASSED")


def test_easy_task_full_run():
    """Full run through easy task — should complete with a score."""
    env = EmailTriageEnv()
    obs = env.reset("easy_spam_filter")

    answers = [
        SpamClass.NOT_SPAM,  # easy_01: legit
        SpamClass.SPAM,      # easy_02: spam
        SpamClass.NOT_SPAM,  # easy_03: legit
        SpamClass.SPAM,      # easy_04: spam
        SpamClass.NOT_SPAM,  # easy_05: legit
    ]

    for ans in answers:
        result = env.step(Action(classify=ans))

    assert result.done is True
    score = env.get_final_score()
    assert score == 1.0, f"Perfect answers should score 1.0, got {score}"
    print(f"✅ test_easy_task_full_run PASSED (score={score})")


def test_medium_task_partial_credit():
    """Medium task should give partial credit for close priority."""
    env = EmailTriageEnv()
    env.reset("medium_priority_route")

    # med_01: ground truth is CRITICAL/ENGINEERING
    action = Action(priority=Priority.HIGH, route_to=Department.ENGINEERING)
    result = env.step(action)

    # Should get partial credit: 0.25 (priority one off) + 0.5 (correct routing) = 0.75
    assert result.reward == 0.75, f"Expected 0.75, got {result.reward}"
    print(f"✅ test_medium_task_partial_credit PASSED (reward={result.reward})")


def test_state_reflects_progress():
    """state() should reflect current progress."""
    env = EmailTriageEnv()
    env.reset("easy_spam_filter")

    state = env.state()
    assert state.current_step == 0
    assert state.done is False

    env.step(Action(classify=SpamClass.NOT_SPAM))

    state = env.state()
    assert state.current_step == 1
    assert len(state.history) == 1
    print("✅ test_state_reflects_progress PASSED")


def test_step_after_done_raises():
    """Stepping after episode is done should raise RuntimeError."""
    env = EmailTriageEnv()
    obs = env.reset("easy_spam_filter")

    for _ in range(5):
        env.step(Action(classify=SpamClass.NOT_SPAM))

    try:
        env.step(Action(classify=SpamClass.NOT_SPAM))
        assert False, "Should have raised RuntimeError"
    except RuntimeError:
        pass
    print("✅ test_step_after_done_raises PASSED")


def test_invalid_task_raises():
    """reset() with an invalid task_id should raise ValueError."""
    env = EmailTriageEnv()
    try:
        env.reset("nonexistent_task")
        assert False, "Should have raised ValueError"
    except ValueError:
        pass
    print("✅ test_invalid_task_raises PASSED")


if __name__ == "__main__":
    test_reset_returns_observation()
    test_step_returns_result()
    test_easy_task_full_run()
    test_medium_task_partial_credit()
    test_state_reflects_progress()
    test_step_after_done_raises()
    test_invalid_task_raises()
    print("\n🎉 ALL TESTS PASSED!")

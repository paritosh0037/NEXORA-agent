"""
Deterministic grading logic for the Email Triage environment.
Each task type has specific grading criteria with partial credit and penalties.
"""

from __future__ import annotations

from difflib import SequenceMatcher

from env.models import Action, EmailGroundTruth, SpamClass


def grade_easy(action: Action, truth: EmailGroundTruth) -> tuple[float, dict]:
    """
    Grade EASY task: Spam classification only.
    Returns (reward, feedback_dict).
    
    Scoring:
    - Correct classification: 1.0
    - Incorrect classification: 0.0
    - Missing classification: -0.05 (penalty for no action)
    """
    feedback = {}

    if action.classify is None:
        feedback["classify"] = "❌ No classification provided"
        return max(0.0, -0.05), feedback

    expected = SpamClass.SPAM if truth.is_spam else SpamClass.NOT_SPAM

    if action.classify == expected:
        feedback["classify"] = f"✅ Correct! Email is {expected.value}"
        return 1.0, feedback
    else:
        feedback["classify"] = f"❌ Incorrect. Expected {expected.value}, got {action.classify.value}"
        return 0.0, feedback


def grade_medium(action: Action, truth: EmailGroundTruth) -> tuple[float, dict]:
    """
    Grade MEDIUM task: Priority + Routing.
    Returns (reward, feedback_dict).
    
    Scoring (each worth 0.5):
    - Priority: exact match = 0.5, one level off = 0.25, else 0.0
    - Routing: exact match = 0.5, else 0.0
    - Penalties: -0.05 per missing field
    """
    reward = 0.0
    feedback = {}

    # ── Priority grading (0.5 max) ──
    if action.priority is None:
        feedback["priority"] = "❌ No priority provided"
        reward -= 0.05
    else:
        priority_order = ["low", "medium", "high", "critical"]
        try:
            expected_idx = priority_order.index(truth.priority.value)
            actual_idx = priority_order.index(action.priority.value)
            diff = abs(expected_idx - actual_idx)

            if diff == 0:
                reward += 0.5
                feedback["priority"] = f"✅ Correct priority: {truth.priority.value}"
            elif diff == 1:
                reward += 0.25
                feedback["priority"] = f"⚠️ Close! Expected {truth.priority.value}, got {action.priority.value} (partial credit)"
            else:
                feedback["priority"] = f"❌ Expected {truth.priority.value}, got {action.priority.value}"
        except ValueError:
            feedback["priority"] = f"❌ Invalid priority value: {action.priority}"

    # ── Routing grading (0.5 max) ──
    if action.route_to is None:
        feedback["route_to"] = "❌ No department provided"
        reward -= 0.05
    elif action.route_to == truth.department:
        reward += 0.5
        feedback["route_to"] = f"✅ Correct department: {truth.department.value}"
    else:
        feedback["route_to"] = f"❌ Expected {truth.department.value}, got {action.route_to.value}"

    return max(0.0, reward), feedback


def grade_hard(action: Action, truth: EmailGroundTruth) -> tuple[float, dict]:
    """
    Grade HARD task: Full triage pipeline.
    Returns (reward, feedback_dict).
    
    Scoring weights:
    - Spam classification:  0.15
    - Priority:             0.20
    - Routing:              0.20
    - Sentiment:            0.15
    - Reply summary:        0.15
    - Compliance flag:      0.15
    
    Bonus: +0.05 for correctly flagging compliance issues
    Penalties: -0.05 per missing required field
    """
    reward = 0.0
    feedback = {}
    WEIGHTS = {
        "classify": 0.15,
        "priority": 0.20,
        "route_to": 0.20,
        "sentiment": 0.15,
        "reply_summary": 0.15,
        "compliance": 0.15,
    }

    # ── 1. Spam classification (0.15) ──
    if action.classify is None:
        feedback["classify"] = "❌ No classification provided"
        reward -= 0.05
    else:
        expected = SpamClass.SPAM if truth.is_spam else SpamClass.NOT_SPAM
        if action.classify == expected:
            reward += WEIGHTS["classify"]
            feedback["classify"] = f"✅ Correct: {expected.value}"
        else:
            feedback["classify"] = f"❌ Expected {expected.value}, got {action.classify.value}"

    # ── 2. Priority (0.20) ──
    if action.priority is None:
        feedback["priority"] = "❌ No priority provided"
        reward -= 0.05
    else:
        priority_order = ["low", "medium", "high", "critical"]
        try:
            expected_idx = priority_order.index(truth.priority.value)
            actual_idx = priority_order.index(action.priority.value)
            diff = abs(expected_idx - actual_idx)

            if diff == 0:
                reward += WEIGHTS["priority"]
                feedback["priority"] = f"✅ Correct: {truth.priority.value}"
            elif diff == 1:
                reward += WEIGHTS["priority"] * 0.5
                feedback["priority"] = f"⚠️ Close: expected {truth.priority.value}, got {action.priority.value}"
            else:
                feedback["priority"] = f"❌ Expected {truth.priority.value}, got {action.priority.value}"
        except ValueError:
            feedback["priority"] = f"❌ Invalid priority"

    # ── 3. Routing (0.20) ──
    if action.route_to is None:
        feedback["route_to"] = "❌ No department provided"
        reward -= 0.05
    elif action.route_to == truth.department:
        reward += WEIGHTS["route_to"]
        feedback["route_to"] = f"✅ Correct: {truth.department.value}"
    else:
        feedback["route_to"] = f"❌ Expected {truth.department.value}, got {action.route_to.value}"

    # ── 4. Sentiment (0.15) ──
    if action.sentiment is None:
        feedback["sentiment"] = "❌ No sentiment provided"
        reward -= 0.05
    elif action.sentiment == truth.sentiment:
        reward += WEIGHTS["sentiment"]
        feedback["sentiment"] = f"✅ Correct: {truth.sentiment.value}"
    else:
        # Partial credit for close sentiments
        close_pairs = {
            ("negative", "urgent"), ("urgent", "negative"),
            ("positive", "neutral"), ("neutral", "positive"),
        }
        pair = (action.sentiment.value, truth.sentiment.value)
        if pair in close_pairs:
            reward += WEIGHTS["sentiment"] * 0.5
            feedback["sentiment"] = f"⚠️ Close: expected {truth.sentiment.value}, got {action.sentiment.value}"
        else:
            feedback["sentiment"] = f"❌ Expected {truth.sentiment.value}, got {action.sentiment.value}"

    # ── 5. Reply summary (0.15) ──
    if truth.requires_reply:
        if action.reply_summary is None or len(action.reply_summary.strip()) == 0:
            feedback["reply_summary"] = "❌ Reply summary required but not provided"
            reward -= 0.05
        else:
            # Keyword-based scoring
            summary_lower = action.reply_summary.lower()
            if truth.ideal_reply_keywords:
                matches = sum(1 for kw in truth.ideal_reply_keywords if kw.lower() in summary_lower)
                keyword_score = min(1.0, matches / max(1, len(truth.ideal_reply_keywords) * 0.5))
                reward += WEIGHTS["reply_summary"] * keyword_score

                if keyword_score >= 0.8:
                    feedback["reply_summary"] = f"✅ Excellent reply summary ({matches}/{len(truth.ideal_reply_keywords)} keywords)"
                elif keyword_score >= 0.4:
                    feedback["reply_summary"] = f"⚠️ Partial reply ({matches}/{len(truth.ideal_reply_keywords)} keywords)"
                else:
                    feedback["reply_summary"] = f"❌ Reply lacks key points ({matches}/{len(truth.ideal_reply_keywords)} keywords)"
            else:
                # No keywords to check, award for providing any response
                reward += WEIGHTS["reply_summary"] * 0.7
                feedback["reply_summary"] = "⚠️ Reply provided (no keyword rubric for this email)"
    else:
        if action.reply_summary and len(action.reply_summary.strip()) > 0:
            feedback["reply_summary"] = "⚠️ Reply not needed for this email (no penalty)"
        else:
            reward += WEIGHTS["reply_summary"]
            feedback["reply_summary"] = "✅ Correctly did not reply"

    # ── 6. Compliance flag (0.15 + bonus) ──
    if action.flag_compliance is None:
        feedback["flag_compliance"] = "❌ No compliance flag provided"
        reward -= 0.05
    elif action.flag_compliance == truth.compliance_flag:
        reward += WEIGHTS["compliance"]
        if truth.compliance_flag:
            reward += 0.05  # Bonus for catching compliance issues
            feedback["flag_compliance"] = "✅ Correctly flagged compliance issue (+bonus)"
        else:
            feedback["flag_compliance"] = "✅ Correctly marked as non-compliance"
    else:
        if truth.compliance_flag:
            feedback["flag_compliance"] = "❌ MISSED compliance issue — this email requires legal/regulatory attention"
        else:
            feedback["flag_compliance"] = "❌ False positive — this email is not a compliance concern"

    return max(0.0, min(1.0, reward)), feedback


# ── Grade Router ──────────────────────────────────────────────────────────────

def grade_action(task_id: str, action: Action, truth: EmailGroundTruth) -> tuple[float, dict]:
    """
    Route grading to the appropriate function based on task difficulty.
    Returns (reward: float, feedback: dict).
    """
    if task_id == "easy_spam_filter":
        return grade_easy(action, truth)
    elif task_id == "medium_priority_route":
        return grade_medium(action, truth)
    elif task_id == "hard_full_triage":
        return grade_hard(action, truth)
    else:
        raise ValueError(f"Unknown task_id: {task_id}")

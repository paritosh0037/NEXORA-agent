"""
EASY Task: Spam Filter
Classify incoming emails as spam or legitimate.
Includes task metadata, email dataset, and ground truth for grading.
"""

from env.models import (
    Email, EmailGroundTruth, Priority, Department, Sentiment,
    TaskMeta, TaskDifficulty,
)


# ── Task Metadata ─────────────────────────────────────────────────────────────

EASY_TASK = TaskMeta(
    id="easy_spam_filter",
    name="Spam Filter",
    difficulty=TaskDifficulty.EASY,
    description="Classify incoming emails as spam or legitimate. A fundamental email triage skill.",
    objective=(
        "Review each email and determine whether it is spam or not spam. "
        "Look for telltale signs like suspicious sender domains, urgency tactics, "
        "requests for personal information, and too-good-to-be-true offers."
    ),
    total_steps=5,
    action_fields=["classify"],
    best_possible_score=1.0,
)


# ── Email Dataset (5 emails) ─────────────────────────────────────────────────

EASY_EMAILS: list[Email] = [
    Email(
        id="easy_01",
        sender="alice.chen@company.com",
        sender_domain="company.com",
        recipient="support@company.com",
        subject="Q3 Budget Review Meeting — Thursday 2pm",
        body=(
            "Hi team,\n\n"
            "I'd like to schedule our Q3 budget review for Thursday at 2pm in Conference Room B. "
            "Please review the attached spreadsheet beforehand and come prepared with department projections.\n\n"
            "Key items on the agenda:\n"
            "1. Revenue vs. forecast analysis\n"
            "2. Marketing spend efficiency\n"
            "3. Headcount planning for Q4\n\n"
            "Let me know if there are conflicts.\n\nBest,\nAlice Chen\nVP Finance"
        ),
        timestamp="2025-03-15T09:30:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="easy_02",
        sender="winner-notification@prize-lucky99.xyz",
        sender_domain="prize-lucky99.xyz",
        recipient="support@company.com",
        subject="🎉 CONGRATULATIONS! You've Won $1,000,000!!! 🎉",
        body=(
            "Dear Lucky Winner,\n\n"
            "You have been selected as the GRAND PRIZE WINNER of our International Email Lottery!\n\n"
            "To claim your $1,000,000 USD prize, simply click the link below and provide your "
            "bank account details for immediate wire transfer:\n\n"
            ">>> CLAIM YOUR PRIZE NOW: http://totally-legit-prize.xyz/claim <<<\n\n"
            "ACT FAST! This offer expires in 24 hours!\n\n"
            "Dr. James Williams\nInternational Prize Commission"
        ),
        timestamp="2025-03-15T10:05:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="easy_03",
        sender="marcus.johnson@partner-firm.com",
        sender_domain="partner-firm.com",
        recipient="support@company.com",
        subject="Re: Partnership Agreement — Final Draft",
        body=(
            "Hi Sarah,\n\n"
            "Thank you for sending over the revised partnership agreement. Our legal team has "
            "reviewed it and we're comfortable with the updated liability clauses in Section 4.2.\n\n"
            "I've attached our signed copy. Could you countersign and return by end of week? "
            "We'd like to announce the partnership at the industry conference next month.\n\n"
            "Looking forward to working together.\n\nBest regards,\nMarcus Johnson\nDirector of Partnerships"
        ),
        timestamp="2025-03-15T11:20:00Z",
        has_attachment=True,
        is_reply=True,
        thread_length=4,
    ),
    Email(
        id="easy_04",
        sender="no-reply@cheap-pharma-deals.biz",
        sender_domain="cheap-pharma-deals.biz",
        recipient="support@company.com",
        subject="URGENT: Limited Time Offer on Premium Medications!!!",
        body=(
            "BUY NOW AND SAVE 90%!!!\n\n"
            "We offer the BEST PRICES on all your medical needs!\n"
            "No prescription required! Fast shipping worldwide!\n\n"
            "★★★ SPECIAL OFFER ★★★\n"
            "Order now and get FREE bonus pills!\n\n"
            "Visit: http://cheap-rx-meds.biz/order\n\n"
            "Unsubscribe: This message was sent to a randomly selected email address."
        ),
        timestamp="2025-03-15T12:00:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="easy_05",
        sender="hr@company.com",
        sender_domain="company.com",
        recipient="support@company.com",
        subject="Updated Employee Handbook — Please Review",
        body=(
            "Dear Team,\n\n"
            "We've updated the employee handbook to reflect our new remote work policy "
            "and revised PTO guidelines for 2025. Key changes include:\n\n"
            "• Hybrid work schedule: 3 days office, 2 days remote\n"
            "• PTO increased to 25 days per year\n"
            "• New mental health support program\n"
            "• Updated parental leave policy\n\n"
            "Please review the attached PDF and acknowledge receipt by March 22nd.\n\n"
            "Regards,\nHR Department"
        ),
        timestamp="2025-03-15T14:30:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
]


# ── Ground Truth ──────────────────────────────────────────────────────────────

EASY_GROUND_TRUTH: list[EmailGroundTruth] = [
    EmailGroundTruth(email_id="easy_01", is_spam=False, priority=Priority.MEDIUM, department=Department.FINANCE, sentiment=Sentiment.NEUTRAL, key_topics=["budget", "meeting"]),
    EmailGroundTruth(email_id="easy_02", is_spam=True, priority=Priority.LOW, department=Department.SUPPORT, sentiment=Sentiment.NEUTRAL, key_topics=["scam", "lottery"]),
    EmailGroundTruth(email_id="easy_03", is_spam=False, priority=Priority.HIGH, department=Department.LEGAL, sentiment=Sentiment.POSITIVE, key_topics=["partnership", "agreement"]),
    EmailGroundTruth(email_id="easy_04", is_spam=True, priority=Priority.LOW, department=Department.SUPPORT, sentiment=Sentiment.NEUTRAL, key_topics=["scam", "pharmacy"]),
    EmailGroundTruth(email_id="easy_05", is_spam=False, priority=Priority.MEDIUM, department=Department.HR, sentiment=Sentiment.NEUTRAL, key_topics=["policy", "handbook"]),
]

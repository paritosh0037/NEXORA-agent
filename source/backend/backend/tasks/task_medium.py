"""
MEDIUM Task: Priority & Route
Assign priority levels and route emails to the correct department.
Includes task metadata, email dataset, and ground truth for grading.
"""

from env.models import (
    Email, EmailGroundTruth, Priority, Department, Sentiment,
    TaskMeta, TaskDifficulty,
)


# ── Task Metadata ─────────────────────────────────────────────────────────────

MEDIUM_TASK = TaskMeta(
    id="medium_priority_route",
    name="Priority & Route",
    difficulty=TaskDifficulty.MEDIUM,
    description="Assign priority levels and route emails to the correct department.",
    objective=(
        "For each email, determine the appropriate priority level "
        "(low/medium/high/critical) based on urgency and business impact, "
        "then route it to the correct department (engineering/sales/support/legal/hr/finance/marketing). "
        "Consider the sender, subject matter, and requested response time."
    ),
    total_steps=8,
    action_fields=["priority", "route_to"],
    best_possible_score=1.0,
)


# ── Email Dataset (8 emails) ─────────────────────────────────────────────────

MEDIUM_EMAILS: list[Email] = [
    Email(
        id="med_01",
        sender="cto@company.com",
        sender_domain="company.com",
        recipient="support@company.com",
        subject="CRITICAL: Production Database Down — All Hands",
        body=(
            "Team,\n\n"
            "Our production PostgreSQL cluster is experiencing cascading failures. "
            "Customer-facing APIs are returning 500 errors and we're losing approximately "
            "$5,000/minute in transaction volume.\n\n"
            "I need the following IMMEDIATELY:\n"
            "1. DBA team to investigate replication lag\n"
            "2. SRE to spin up failover nodes\n"
            "3. Customer comms to draft incident notification\n\n"
            "War room link: https://meet.company.com/incident-2025-03\n\n"
            "This is a P0. Drop everything.\n\n— CTO"
        ),
        timestamp="2025-03-16T02:15:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="med_02",
        sender="jenna.park@client-corp.com",
        sender_domain="client-corp.com",
        recipient="support@company.com",
        subject="Invoice #4829 — Payment Discrepancy",
        body=(
            "Hello,\n\n"
            "I'm writing regarding Invoice #4829 dated February 28th. The total shows $45,200 "
            "but our purchase order was for $42,000. There appears to be an unauthorized "
            "surcharge of $3,200 labeled 'premium support tier'.\n\n"
            "We did not agree to this tier in our contract (ref: MSA-2024-1182, Section 3.1). "
            "Please review and issue a corrected invoice at your earliest convenience.\n\n"
            "If this isn't resolved within 5 business days, we'll need to escalate through "
            "our procurement team.\n\nRegards,\nJenna Park\nAccounts Payable, Client Corp"
        ),
        timestamp="2025-03-16T08:45:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="med_03",
        sender="recruitment@techtalent.io",
        sender_domain="techtalent.io",
        recipient="support@company.com",
        subject="Top Senior Engineers Available — Q2 Staffing",
        body=(
            "Hi Hiring Manager,\n\n"
            "We have several pre-vetted senior engineers available for immediate placement:\n\n"
            "• 3x Senior Backend Engineers (Go, Python) — 5+ years\n"
            "• 2x ML Engineers (PyTorch, TensorFlow) — 4+ years\n"
            "• 1x Staff SRE (Kubernetes, AWS) — 8+ years\n\n"
            "All candidates are available for contract-to-hire or full-time. "
            "Would you have 15 minutes this week to discuss your Q2 headcount plans?\n\n"
            "Best,\nTech Talent Recruiting"
        ),
        timestamp="2025-03-16T09:00:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="med_04",
        sender="legal-notices@regulator.gov",
        sender_domain="regulator.gov",
        recipient="support@company.com",
        subject="Notice of Regulatory Inquiry — Data Privacy Compliance",
        body=(
            "Dear Compliance Officer,\n\n"
            "This letter serves as formal notification that our agency is conducting a "
            "routine inquiry into your organization's compliance with the Data Privacy "
            "Protection Act (DPPA) of 2023.\n\n"
            "You are required to provide the following within 30 calendar days:\n"
            "1. Data processing records for the past 12 months\n"
            "2. Privacy impact assessments for new product launches\n"
            "3. Records of data subject access requests and responses\n"
            "4. Third-party data sharing agreements\n\n"
            "Failure to respond may result in administrative penalties.\n\n"
            "Office of Data Protection\nRegulatory Authority"
        ),
        timestamp="2025-03-16T10:30:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="med_05",
        sender="david.wilson@company.com",
        sender_domain="company.com",
        recipient="support@company.com",
        subject="Feature Request: Dark Mode for Mobile App",
        body=(
            "Hey product team,\n\n"
            "We've been getting a lot of user feedback requesting dark mode for our mobile app. "
            "I compiled some stats:\n\n"
            "• 340 support tickets mentioning dark mode in Q1\n"
            "• 4.2★ → 3.8★ app store rating trend (common complaint)\n"
            "• Top 3 competitor apps all have dark mode\n\n"
            "I think we should prioritize this for the next sprint. Happy to write up "
            "a detailed spec if the team is interested.\n\nThanks,\nDavid"
        ),
        timestamp="2025-03-16T11:00:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="med_06",
        sender="angry.customer@email.com",
        sender_domain="email.com",
        recipient="support@company.com",
        subject="TERRIBLE SERVICE — I want a FULL REFUND",
        body=(
            "To whom it may concern,\n\n"
            "I have been a customer for 3 years and I have NEVER experienced such appalling service. "
            "My account was charged TWICE for the same subscription ($299 each!) and nobody "
            "in your chat support could help me.\n\n"
            "I was transferred 4 times, put on hold for 45 minutes, and then disconnected. "
            "This is absolutely unacceptable.\n\n"
            "I demand:\n"
            "1. Immediate refund of the duplicate charge ($299)\n"
            "2. One month free service as compensation\n"
            "3. A direct phone number to a manager\n\n"
            "If I don't hear back within 24 hours, I'm filing a complaint with the BBB "
            "and posting reviews everywhere.\n\n"
            "Extremely disappointed,\nAlex Thompson"
        ),
        timestamp="2025-03-16T13:20:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="med_07",
        sender="marketing@company.com",
        sender_domain="company.com",
        recipient="support@company.com",
        subject="Q2 Campaign Assets — Review Needed by Friday",
        body=(
            "Hi creative team,\n\n"
            "The Q2 marketing campaign assets are ready for review. We need sign-off "
            "by Friday to hit our launch date of April 1st.\n\n"
            "Deliverables attached:\n"
            "• Social media ad set (12 variants)\n"
            "• Email newsletter template\n"
            "• Landing page mockup\n"
            "• Blog post drafts (3)\n\n"
            "Please focus your review on brand consistency and messaging alignment "
            "with our new positioning statement.\n\nThanks,\nMarketing Team"
        ),
        timestamp="2025-03-16T14:00:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="med_08",
        sender="sales-lead@bigcorp.com",
        sender_domain="bigcorp.com",
        recipient="support@company.com",
        subject="Enterprise License Inquiry — 500+ Seats",
        body=(
            "Hello,\n\n"
            "I'm the VP of Technology at BigCorp (Fortune 500, 12,000 employees). "
            "We're evaluating solutions for our global team and your platform is on our shortlist.\n\n"
            "We'd need:\n"
            "• Enterprise license for 500+ seats\n"
            "• SSO integration (Okta)\n"
            "• Dedicated support SLA\n"
            "• Custom deployment options (on-prem or VPC)\n"
            "• Security audit / SOC2 report\n\n"
            "Our evaluation committee meets April 10th. Can we schedule a demo "
            "and get pricing by end of next week?\n\n"
            "Best,\nRobert Chang\nVP Technology, BigCorp"
        ),
        timestamp="2025-03-16T15:30:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
]


# ── Ground Truth ──────────────────────────────────────────────────────────────

MEDIUM_GROUND_TRUTH: list[EmailGroundTruth] = [
    EmailGroundTruth(email_id="med_01", is_spam=False, priority=Priority.CRITICAL, department=Department.ENGINEERING, sentiment=Sentiment.URGENT, compliance_flag=False, key_topics=["outage", "database", "production"]),
    EmailGroundTruth(email_id="med_02", is_spam=False, priority=Priority.HIGH, department=Department.FINANCE, sentiment=Sentiment.NEGATIVE, compliance_flag=False, key_topics=["invoice", "billing", "dispute"]),
    EmailGroundTruth(email_id="med_03", is_spam=False, priority=Priority.LOW, department=Department.HR, sentiment=Sentiment.NEUTRAL, compliance_flag=False, key_topics=["recruiting", "hiring"]),
    EmailGroundTruth(email_id="med_04", is_spam=False, priority=Priority.CRITICAL, department=Department.LEGAL, sentiment=Sentiment.NEUTRAL, compliance_flag=True, key_topics=["regulatory", "compliance", "privacy"]),
    EmailGroundTruth(email_id="med_05", is_spam=False, priority=Priority.MEDIUM, department=Department.ENGINEERING, sentiment=Sentiment.POSITIVE, compliance_flag=False, key_topics=["feature request", "dark mode"]),
    EmailGroundTruth(email_id="med_06", is_spam=False, priority=Priority.HIGH, department=Department.SUPPORT, sentiment=Sentiment.NEGATIVE, compliance_flag=False, key_topics=["refund", "complaint", "billing"]),
    EmailGroundTruth(email_id="med_07", is_spam=False, priority=Priority.MEDIUM, department=Department.MARKETING, sentiment=Sentiment.NEUTRAL, compliance_flag=False, key_topics=["campaign", "review", "marketing"]),
    EmailGroundTruth(email_id="med_08", is_spam=False, priority=Priority.HIGH, department=Department.SALES, sentiment=Sentiment.POSITIVE, compliance_flag=False, key_topics=["enterprise", "license", "demo"]),
]

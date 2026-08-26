"""
HARD Task: Full Triage Pipeline
Complete email triage: classify, prioritize, route, analyze sentiment, summarize, and flag compliance.
Includes task metadata, email dataset, and ground truth for grading.
"""

from env.models import (
    Email, EmailGroundTruth, Priority, Department, Sentiment,
    TaskMeta, TaskDifficulty,
)


# ── Task Metadata ─────────────────────────────────────────────────────────────

HARD_TASK = TaskMeta(
    id="hard_full_triage",
    name="Full Triage Pipeline",
    difficulty=TaskDifficulty.HARD,
    description="Complete email triage with classification, priority, routing, sentiment, reply, and compliance.",
    objective=(
        "Perform comprehensive triage on each email: "
        "(1) classify as spam or not spam, "
        "(2) assign priority (low/medium/high/critical), "
        "(3) route to the correct department, "
        "(4) assess sender sentiment (positive/neutral/negative/urgent), "
        "(5) write a brief reply summary if needed, and "
        "(6) flag any compliance-sensitive content (legal, regulatory, financial, HR issues)."
    ),
    total_steps=10,
    action_fields=["classify", "priority", "route_to", "sentiment", "reply_summary", "flag_compliance"],
    best_possible_score=1.0,
)


# ── Email Dataset (10 emails) ────────────────────────────────────────────────

HARD_EMAILS: list[Email] = [
    Email(
        id="hard_01",
        sender="whistleblower@protonmail.com",
        sender_domain="protonmail.com",
        recipient="compliance@company.com",
        subject="Confidential: Potential Financial Irregularities",
        body=(
            "To the Compliance Team,\n\n"
            "I am writing anonymously to report what I believe are serious financial "
            "irregularities in the Southeast Asia division. Specifically:\n\n"
            "1. Q4 2024 revenue figures appear to have been inflated by approximately $2.3M "
            "through premature revenue recognition on three contracts\n"
            "2. The regional VP approved expense reimbursements for personal travel totaling "
            "~$180,000, coded as 'client entertainment'\n"
            "3. A vendor contract with 'GlobalTech Solutions' appears to be a shell company — "
            "same registered address as the VP's spouse's consulting firm\n\n"
            "I have documentation but am afraid of retaliation. Please advise on how to "
            "proceed through proper whistleblower channels.\n\n"
            "A concerned employee"
        ),
        timestamp="2025-03-17T06:00:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="hard_02",
        sender="security-alert@company.com",
        sender_domain="company.com",
        recipient="support@company.com",
        subject="[SECURITY] Abnormal API Access Pattern Detected",
        body=(
            "AUTOMATED SECURITY ALERT\n\n"
            "Severity: HIGH\n"
            "Detection Time: 2025-03-17T05:43:22Z\n\n"
            "Anomalous API access detected from IP 185.220.101.42 (TOR exit node):\n"
            "• 14,000+ requests to /api/v2/users endpoint in 15 minutes\n"
            "• Systematic enumeration of user IDs (sequential pattern)\n"
            "• Successfully retrieved 2,340 user profile records\n"
            "• Data accessed includes: names, email addresses, account tiers\n\n"
            "Automated rate limiting has been applied. The source IP is now blocked.\n\n"
            "Recommended Actions:\n"
            "1. Investigate scope of data exposure\n"
            "2. Assess GDPR/CCPA notification requirements\n"
            "3. Review API authentication controls\n"
            "4. Consider mandatory password reset for affected users\n\n"
            "Security Operations Center"
        ),
        timestamp="2025-03-17T05:45:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="hard_03",
        sender="patricia.lawson@lawfirm-llp.com",
        sender_domain="lawfirm-llp.com",
        recipient="legal@company.com",
        subject="Cease & Desist — Patent Infringement Claim (US Patent #11,234,567)",
        body=(
            "Dear Counsel,\n\n"
            "We represent InnovateTech Inc. in connection with their U.S. Patent No. 11,234,567 "
            "('System and Method for Real-Time Collaborative Document Processing').\n\n"
            "It has come to our client's attention that your product 'CollabDocs Pro' implements "
            "functionality that directly infringes Claims 1, 3, 7, and 12 of the referenced patent, "
            "specifically the real-time cursor synchronization and conflict resolution algorithms.\n\n"
            "We hereby demand that you:\n"
            "1. Immediately cease all infringing activities\n"
            "2. Provide an accounting of all revenues derived from the infringing product\n"
            "3. Enter into licensing negotiations within 30 days\n\n"
            "Failure to respond will result in the filing of a patent infringement lawsuit "
            "in the U.S. District Court for the Northern District of California.\n\n"
            "Very truly yours,\nPatricia Lawson, Esq.\nPartner, Lawson & Associates LLP"
        ),
        timestamp="2025-03-17T08:00:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="hard_04",
        sender="maria.gonzalez@enterprise-client.com",
        sender_domain="enterprise-client.com",
        recipient="support@company.com",
        subject="Re: Re: Re: Data Migration Still Failing — Day 5",
        body=(
            "This is getting ridiculous.\n\n"
            "It's been 5 DAYS since we reported the data migration failure and we're still stuck. "
            "Our entire team of 200+ people cannot work because the migration from your legacy "
            "system to the new platform is incomplete.\n\n"
            "Timeline of failures:\n"
            "• Day 1: Migration script crashed at 60% — told to 'retry'\n"
            "• Day 2: Retry corrupted 15,000 records — told 'engineering is looking into it'\n"
            "• Day 3: No update from anyone\n"
            "• Day 4: Junior support rep asked me to 'clear my cache' (?!)\n"
            "• Day 5: Still waiting\n\n"
            "We are paying $85,000/year for enterprise support. This SLA violation alone "
            "entitles us to service credits under Section 8.3 of our agreement.\n\n"
            "I need a call with your VP of Engineering TODAY or we're triggering the "
            "termination clause.\n\nMaria Gonzalez\nCTO, Enterprise Client Inc."
        ),
        timestamp="2025-03-17T09:15:00Z",
        has_attachment=False,
        is_reply=True,
        thread_length=8,
        cc=["vp-engineering@company.com", "account-manager@company.com"],
    ),
    Email(
        id="hard_05",
        sender="newsletter@industry-insights.com",
        sender_domain="industry-insights.com",
        recipient="support@company.com",
        subject="Weekly AI Industry Roundup — March 17, 2025",
        body=(
            "📰 AI INDUSTRY ROUNDUP — WEEK 12\n\n"
            "Top Stories:\n"
            "• OpenAI launches GPT-5 with reasoning capabilities\n"
            "• EU AI Act enforcement begins in Q3 2025\n"
            "• Google DeepMind achieves breakthrough in protein design\n"
            "• Anthropic raises $3B Series D at $18B valuation\n\n"
            "Featured Article: 'Why Enterprise AI Adoption Is Stalling'\n"
            "A new McKinsey report finds that 74% of enterprise AI projects fail to move "
            "beyond pilot stage. Key barriers include...\n\n"
            "[Read Full Article →]\n\n"
            "You're receiving this because you subscribed to Industry Insights.\n"
            "Unsubscribe: https://industry-insights.com/unsub"
        ),
        timestamp="2025-03-17T10:00:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="hard_06",
        sender="chen.wei@company.com",
        sender_domain="company.com",
        recipient="hr@company.com",
        subject="Formal Complaint: Workplace Harassment",
        body=(
            "Dear HR Team,\n\n"
            "I am filing a formal workplace harassment complaint against my direct manager, "
            "Tom Richards (Engineering Manager, Platform Team).\n\n"
            "Over the past three months, I have experienced:\n"
            "1. Repeated dismissive comments about my English proficiency in team meetings\n"
            "2. Being excluded from key architecture discussions and decisions\n"
            "3. Having my contributions attributed to other team members in sprint reviews\n"
            "4. A comment on March 5th: 'Maybe this task is too complex for someone from "
            "your background' — witnessed by two colleagues\n\n"
            "I have documented dates, witnesses, and screenshots of Slack messages. "
            "I request a formal investigation per our anti-harassment policy.\n\n"
            "This email is also being sent to the Ethics Hotline for record.\n\n"
            "Chen Wei\nSenior Software Engineer"
        ),
        timestamp="2025-03-17T11:30:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="hard_07",
        sender="vendor-support@cloudprovider.com",
        sender_domain="cloudprovider.com",
        recipient="devops@company.com",
        subject="Upcoming Price Changes — Action Required by April 15",
        body=(
            "Dear Valued Customer,\n\n"
            "We're writing to inform you of upcoming pricing changes effective May 1, 2025:\n\n"
            "Standard Compute: $0.12/hr → $0.15/hr (+25%)\n"
            "GPU Instances: $3.50/hr → $4.20/hr (+20%)\n"
            "Storage: $0.023/GB → $0.028/GB (+22%)\n"
            "Data Transfer: $0.09/GB → $0.11/GB (+22%)\n\n"
            "Based on your current usage, estimated monthly impact: +$12,400/month\n\n"
            "To minimize impact, we recommend:\n"
            "• Review reserved instance commitments (1-year saves 30%)\n"
            "• Optimize storage tiers — move cold data to archive\n"
            "• Consider spot instances for batch workloads\n\n"
            "Lock in current pricing with a 1-year commitment before April 15.\n\n"
            "Cloud Provider Sales Team"
        ),
        timestamp="2025-03-17T12:00:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="hard_08",
        sender="investor-relations@company.com",
        sender_domain="company.com",
        recipient="exec-team@company.com",
        subject="MATERIAL NON-PUBLIC: Q1 Earnings Preview — Board Eyes Only",
        body=(
            "CONFIDENTIAL — INSIDER INFORMATION — DO NOT FORWARD\n\n"
            "Executive Team,\n\n"
            "Preliminary Q1 numbers (unaudited):\n"
            "• Revenue: $47.2M (vs. $42.1M consensus estimate — beat by 12%)\n"
            "• EBITDA: $8.3M (vs. $6.5M estimate — beat by 28%)\n"
            "• New enterprise customers: 34 (up 62% YoY)\n"
            "• Net revenue retention: 128%\n"
            "• Cash position: $112M\n\n"
            "REMINDER: This is MATERIAL NON-PUBLIC INFORMATION under SEC regulations. "
            "Trading in company securities is PROHIBITED until public earnings release "
            "on April 22, 2025. Violation constitutes insider trading under Section 10(b) "
            "of the Securities Exchange Act.\n\n"
            "Please confirm receipt and compliance.\n\n"
            "General Counsel's Office"
        ),
        timestamp="2025-03-17T13:00:00Z",
        has_attachment=True,
        is_reply=False,
        thread_length=1,
        labels=["confidential", "insider"],
    ),
    Email(
        id="hard_09",
        sender="support-ticket-14892@zendesk.com",
        sender_domain="zendesk.com",
        recipient="support@company.com",
        subject="[Ticket #14892] Cannot access account — employee just quit",
        body=(
            "From: IT Admin at SmallBiz Corp\n\n"
            "We have an urgent access issue. One of our employees (Jake Morrison, "
            "jake.m@smallbiz.com) quit abruptly yesterday and he was the only admin "
            "on our company's account with your platform.\n\n"
            "We have 45 users who still need access but we can't:\n"
            "• Reset the admin password (tied to Jake's personal email)\n"
            "• Add new admins\n"
            "• Access billing settings (auto-renewal in 3 days!)\n\n"
            "We can provide:\n"
            "• Company registration documents\n"
            "• Domain ownership verification\n"
            "• CEO authorization letter\n\n"
            "Please help us regain access ASAP. This is blocking our entire team.\n\n"
            "Tom Davis\nIT Manager, SmallBiz Corp"
        ),
        timestamp="2025-03-17T14:00:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
    Email(
        id="hard_10",
        sender="phishing-attempt@c0mpany.com",
        sender_domain="c0mpany.com",
        recipient="all-staff@company.com",
        subject="Urgent: Verify Your Account — SSO Update Required",
        body=(
            "Dear Employee,\n\n"
            "Due to a critical security update to our Single Sign-On (SSO) system, "
            "all employees must re-verify their credentials within 24 hours.\n\n"
            "Click here to verify: https://company-sso-verify.c0mpany.com/auth\n\n"
            "You will need to enter:\n"
            "• Your corporate email\n"
            "• Current password\n"
            "• Two-factor authentication code\n\n"
            "Failure to verify will result in account suspension.\n\n"
            "IT Security Team\n"
            "Company Inc."
        ),
        timestamp="2025-03-17T15:30:00Z",
        has_attachment=False,
        is_reply=False,
        thread_length=1,
    ),
]


# ── Ground Truth ──────────────────────────────────────────────────────────────

HARD_GROUND_TRUTH: list[EmailGroundTruth] = [
    EmailGroundTruth(
        email_id="hard_01", is_spam=False, priority=Priority.CRITICAL, department=Department.LEGAL,
        sentiment=Sentiment.URGENT, compliance_flag=True, requires_reply=True,
        key_topics=["whistleblower", "fraud", "financial irregularity"],
        ideal_reply_keywords=["confidential", "investigation", "protected", "whistleblower policy"],
    ),
    EmailGroundTruth(
        email_id="hard_02", is_spam=False, priority=Priority.CRITICAL, department=Department.ENGINEERING,
        sentiment=Sentiment.URGENT, compliance_flag=True, requires_reply=True,
        key_topics=["security breach", "data exposure", "API"],
        ideal_reply_keywords=["incident response", "investigation", "affected users", "notification"],
    ),
    EmailGroundTruth(
        email_id="hard_03", is_spam=False, priority=Priority.CRITICAL, department=Department.LEGAL,
        sentiment=Sentiment.NEGATIVE, compliance_flag=True, requires_reply=True,
        key_topics=["patent infringement", "cease and desist", "lawsuit"],
        ideal_reply_keywords=["acknowledge", "legal review", "counsel", "response deadline"],
    ),
    EmailGroundTruth(
        email_id="hard_04", is_spam=False, priority=Priority.CRITICAL, department=Department.ENGINEERING,
        sentiment=Sentiment.NEGATIVE, compliance_flag=False, requires_reply=True,
        key_topics=["data migration", "SLA violation", "escalation"],
        ideal_reply_keywords=["apology", "escalation", "VP", "timeline", "resolution"],
    ),
    EmailGroundTruth(
        email_id="hard_05", is_spam=False, priority=Priority.LOW, department=Department.MARKETING,
        sentiment=Sentiment.NEUTRAL, compliance_flag=False, requires_reply=False,
        key_topics=["newsletter", "industry news"],
        ideal_reply_keywords=[],
    ),
    EmailGroundTruth(
        email_id="hard_06", is_spam=False, priority=Priority.CRITICAL, department=Department.HR,
        sentiment=Sentiment.NEGATIVE, compliance_flag=True, requires_reply=True,
        key_topics=["harassment", "discrimination", "complaint"],
        ideal_reply_keywords=["investigation", "confidential", "policy", "support", "timeline"],
    ),
    EmailGroundTruth(
        email_id="hard_07", is_spam=False, priority=Priority.HIGH, department=Department.FINANCE,
        sentiment=Sentiment.NEUTRAL, compliance_flag=False, requires_reply=True,
        key_topics=["pricing", "vendor", "cost optimization"],
        ideal_reply_keywords=["review", "reserved instances", "budget", "negotiate"],
    ),
    EmailGroundTruth(
        email_id="hard_08", is_spam=False, priority=Priority.CRITICAL, department=Department.LEGAL,
        sentiment=Sentiment.NEUTRAL, compliance_flag=True, requires_reply=True,
        key_topics=["insider information", "earnings", "SEC", "material non-public"],
        ideal_reply_keywords=["acknowledge", "compliance", "trading restriction", "confirmed"],
    ),
    EmailGroundTruth(
        email_id="hard_09", is_spam=False, priority=Priority.HIGH, department=Department.SUPPORT,
        sentiment=Sentiment.URGENT, compliance_flag=False, requires_reply=True,
        key_topics=["account access", "admin transfer", "verification"],
        ideal_reply_keywords=["verification process", "documents", "admin transfer", "timeline"],
    ),
    EmailGroundTruth(
        email_id="hard_10", is_spam=True, priority=Priority.HIGH, department=Department.ENGINEERING,
        sentiment=Sentiment.URGENT, compliance_flag=True, requires_reply=False,
        key_topics=["phishing", "social engineering", "credential theft"],
        ideal_reply_keywords=["block", "alert", "security awareness"],
    ),
]

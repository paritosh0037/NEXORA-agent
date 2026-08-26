# OpenEnv Email Triage Environment

A production-ready, OpenEnv-compliant environment that simulates **enterprise email triage** — a real-world task performed daily by organizations worldwide. AI agents (or users) must classify, prioritize, route, and respond to incoming emails.

## 🌍 Real-World Relevance

Every organization triages inbound email:
- **IT departments** filter spam and phishing attempts
- **Support teams** prioritize customer complaints by severity
- **Legal teams** flag compliance-sensitive communications
- **Operations** route messages to the correct department

This environment captures these challenges across three difficulty levels.

---

## 🎯 Tasks

| Task | Difficulty | Steps | Description |
|------|-----------|-------|-------------|
| **Spam Filter** | 🟢 Easy | 5 | Classify emails as spam or legitimate |
| **Priority & Route** | 🟡 Medium | 8 | Assign priority levels and route to departments |
| **Full Triage Pipeline** | 🔴 Hard | 10 | Complete triage: classify, prioritize, route, summarize, flag compliance |

---

## 📐 Action Space

| Field | Type | Values | Used In |
|-------|------|--------|---------|
| `classify` | string | `spam`, `not_spam` | Easy, Hard |
| `priority` | string | `low`, `medium`, `high`, `critical` | Medium, Hard |
| `route_to` | string | `engineering`, `sales`, `support`, `legal`, `hr`, `finance`, `marketing` | Medium, Hard |
| `sentiment` | string | `positive`, `neutral`, `negative`, `urgent` | Hard |
| `reply_summary` | string | Free text (max 500 chars) | Hard |
| `flag_compliance` | boolean | `true`, `false` | Hard |

## 👁️ Observation Space

Each observation contains:
- **current_email**: The email to triage (sender, subject, body, metadata)
- **step**: Current step number
- **total_steps**: Total emails in this task
- **task_id / task_name**: Active task identifier
- **difficulty**: Task difficulty level
- **done**: Whether the episode has ended
- **cumulative_reward**: Running total reward

---

## 🏆 Reward System

- **Partial credit**: Close answers earn partial points (e.g., priority one level off = 50% credit)
- **Keyword matching**: Reply summaries scored against key topics
- **Compliance bonus**: +0.05 for correctly flagging compliance issues
- **Missing field penalty**: -0.05 per required field not provided
- **Final score**: Average reward across all steps (normalized 0.0–1.0)

---

## 🚀 Setup & Usage

### Local Development

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or: venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.app:app --reload --port 8000
```

### Docker

```bash
cd backend

# Build
docker build -t email-triage-env .

# Run
docker run -p 8000:8000 email-triage-env

# With API key (for baseline agent)
docker run -p 8000:8000 -e HF_TOKEN=hf_... email-triage-env
```

### API Usage

```bash
# List tasks
curl http://localhost:8000/tasks

# Start a new episode
curl -X POST http://localhost:8000/reset \
  -H "Content-Type: application/json" \
  -d '{"task_id": "easy_spam_filter"}'

# Submit an action
curl -X POST http://localhost:8000/step \
  -H "Content-Type: application/json" \
  -d '{"action": {"classify": "not_spam"}}'

# Check state
curl http://localhost:8000/state

# Run baseline agent
curl -X POST http://localhost:8000/run-baseline \
  -H "Content-Type: application/json" \
  -d '{"task_id": "easy_spam_filter"}'
```

### Baseline Inference Script

Run the baseline inference script which evaluates a model across all tasks:

```bash
# Set Hugging Face Token
export HF_TOKEN="hf_your_token_here"

# Run the inference script
python -m scripts.run_baseline

# Or run full evaluation
python -m scripts.evaluate
```

---

## 📊 Baseline Scores

| Task | Expected Score | Notes |
|------|---------------|-------|
| Spam Filter | ~0.95 | Near-perfect spam detection |
| Priority & Route | ~0.80 | Priority nuance is challenging |
| Full Triage Pipeline | ~0.70 | Reply quality and compliance flags are hardest |

---

## 📁 Project Structure

```
openenv-project/
│
├── openenv.yaml                  # REQUIRED: environment metadata
├── README.md                     # REQUIRED: full documentation
├── Dockerfile                    # REQUIRED: container setup
├── requirements.txt              # Python dependencies
│
├── env/
│   ├── __init__.py
│   ├── environment.py            # Core OpenEnv implementation
│   ├── models.py                 # Pydantic models (Observation, Action, Reward)
│   ├── state.py                  # Internal state representation
│
├── tasks/
│   ├── __init__.py
│   ├── task_easy.py              # Task 1 + grader
│   ├── task_medium.py            # Task 2 + grader
│   ├── task_hard.py              # Task 3 + grader
│
├── graders/
│   ├── __init__.py
│   ├── base_grader.py            # Shared grading utilities
│
├── scripts/
│   ├── run_baseline.py           # REQUIRED: inference script
│   ├── evaluate.py               # Runs all tasks + scoring
│
├── app/
│   ├── app.py                    # HF Spaces entrypoint (FastAPI)
│
└── tests/
    ├── test_env.py               # Environment tests
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `GET` | `/tasks` | List all tasks |
| `GET` | `/tasks/{id}` | Get task details |
| `POST` | `/reset` | Reset environment (start new episode) |
| `POST` | `/step` | Submit action, get reward |
| `GET` | `/state` | Get current environment state |
| `POST` | `/run-baseline` | Run baseline agent |
| `POST` | `/api-keys` | Set provider API key for current session |
| `GET` | `/api-keys/status` | Check which provider API keys are configured |
| `GET` | `/history` | Get past run history |
| `DELETE` | `/history` | Clear run history |
| `GET` | `/docs` | Interactive API docs (Swagger) |

---

## 📜 License

MIT

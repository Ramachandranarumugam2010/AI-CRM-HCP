# AI-First CRM — HCP Log Interaction Module

An AI-first CRM module for pharmaceutical/life-science field representatives to log interactions with Healthcare Professionals (HCPs) — either through a structured form or a natural-language conversational interface powered by a LangGraph agent.

Built as part of a technical assignment focused on designing an AI-first "Log Interaction" screen.

---

## Overview

Field reps typically log HCP interactions (meetings, calls, visits, emails) after every touchpoint — details like who they spoke to, what was discussed, materials/samples shared, sentiment observed, and follow-up actions. This module lets them do that two ways:

1. **Structured Form** — a traditional form with all fields (HCP name, interaction type, date/time, attendees, topics discussed, materials shared, samples distributed, sentiment, outcomes, follow-up actions).
2. **Conversational AI Chat** — the rep types a free-text description of the interaction (e.g. *"Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure"*), and a LangGraph agent parses it, extracts structured fields via an LLM, and logs it automatically.

Both paths write to the same underlying `interactions` table, so data logged either way is immediately available for follow-up queries and history lookups.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Redux Toolkit, Material UI (MUI) |
| Backend | Python, FastAPI |
| AI Agent Framework | LangGraph |
| LLM | Groq — `gemma2-9b-it` (with `llama-3.3-70b-versatile` as an alternative) |
| Database | PostgreSQL 16 |
| Font | Google Inter |
| Containerization | Docker / Docker Compose |

---

## LangGraph AI Agent

### Role
The LangGraph agent acts as the AI Assistant on the right-hand side of the Log Interaction screen. It receives free-text messages from the rep, determines intent, and routes the request to the appropriate tool — whether that's logging a new interaction, editing an existing one, retrieving history, suggesting a follow-up, or searching for an HCP. It uses the LLM (Groq `gemma2-9b-it`) to extract structured entities (HCP name, interaction type, sentiment, topics, materials, etc.) from unstructured rep input before persisting it to the database.

### Tools

1. **Log Interaction**
   Captures a new interaction from natural language. The LLM extracts entities (HCP name, sentiment, topics discussed, materials/samples shared, outcomes) from the rep's message, resolves the HCP by name against the database, and writes a new row to the `interactions` table. Returns a confirmation summarizing what was logged.

2. **Edit Interaction**
   Allows modification of a previously logged interaction. The rep can reference an interaction conversationally (e.g. *"update my last visit with Dr. Smith — mark sentiment as negative"*), and the tool locates the matching record, updates the specified field(s), and confirms the change.

3. **Get Interaction History**
   Retrieves past interactions for a given HCP (e.g. *"How many visits has Dr. Smith had?"*), returning a summary of interaction count, dates, and sentiment trend.

4. **Suggest Follow-up**
   Analyzes a given HCP's interaction history (past topics, sentiment, outcomes) and recommends next-best actions — e.g. scheduling a follow-up meeting, sending specific materials, or adding the HCP to an advisory board list.

5. **Search HCP**
   Looks up HCP records by name or partial match, returning profile details (specialty, contact info) so the rep can confirm they're logging against the correct doctor.

---

## Project Structure

```
AI-CRM-HCP/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app entrypoint
│   │   ├── models/               # SQLAlchemy models (Interaction, HCP, etc.)
│   │   ├── routers/               # API routes (/hcps, /interactions, /ai/chat)
│   │   ├── agent/                 # LangGraph agent + tool definitions
│   │   └── database.py            # DB connection/session setup
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/store.js                          # Redux store
│   │   ├── features/interaction/interactionSlice.js  # Redux slice (form + chat state)
│   │   ├── pages/AIChat.jsx                       # Log Interaction screen (form + chat UI)
│   │   └── api/client.js                          # Axios API client
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Setup & Running Locally

### Prerequisites
- Docker & Docker Compose
- Node.js (v18+)
- A Groq API key ([console.groq.com](https://console.groq.com/docs/models))

### 1. Environment Variables
Create a `.env` file in the `backend/` directory (use `.env.example` as a template):

```
GROQ_API_KEY=your_groq_api_key_here
DATABASE_URL=postgresql://crm_user:your_password@localhost:5432/ai_crm
```

> **Note:** Never commit `.env` files with real API keys — `.env` is included in `.gitignore`.

### 2. Start the database via Docker
```bash
docker compose up -d
```
This starts the Postgres container (`ai-crm-postgres`) on port `5432`.

### 3. Run the backend
```bash
cd backend
python -m venv venv
source venv/bin/activate   # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Backend runs at `http://localhost:8000`.

### 4. Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

### 5. Log in
Navigate to `http://localhost:5173/` and log in with test credentials, then go to `http://localhost:5173/ai` to access the Log Interaction screen.

---

## Testing the Application

**Structured form path:**
Fill out the form (select an HCP, add interaction details, sentiment) and click **Save Interaction**. A success alert confirms the row was saved.

**Conversational path:**
Type a natural-language message in the AI Assistant chat panel, e.g.:
```
Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure
```
The agent parses and logs the interaction, replying with a confirmation.

**Verify in the database:**
```bash
docker exec -it ai-crm-postgres psql -U crm_user -d ai_crm -c "SELECT * FROM interactions ORDER BY id DESC LIMIT 5;"
```

---

## What This Demonstrates

This project shows how an AI-first CRM can reduce the friction of manual data entry for field reps by letting them log interactions conversationally, while still preserving a structured form for users who prefer precision input. The LangGraph agent centralizes the "brain" of the assistant, orchestrating LLM-based entity extraction with deterministic database tools — giving the flexibility of natural language with the reliability of structured data underneath.

---

## Author

[Your Name]
Submitted as part of the AI-First CRM HCP Module technical assignment.
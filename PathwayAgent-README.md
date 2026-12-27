# Pathway Agent — Autonomous Learning Workspace UI

This build replaces the earlier dashboard UI with the autonomous learning-workspace layout based on the supplied reference image. It preserves the existing React/Vite frontend, FastAPI planner/assessment/interview endpoints, Groq integration, and the AI Tutor RAG endpoint.

## Included UI
- Dashboard with live values derived from the learner's saved roadmap and actual actions triggered in the current session.
- Mission hero, learning metrics, four-step workflow view, execution log and mission control.
- Autonomous roadmap, execution log, skill synthesis, AI Tutor / Co-pilot, interview lab and agent configuration pages.
- Floating co-pilot drawer that uses the same `/api/tutor` LangGraph + FAISS + Sentence Transformers + Groq pipeline.
- Responsive layout for desktop, tablet and mobile.

## Run locally

Backend (from this folder):

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements-api.txt
uvicorn api:app --reload
```

Frontend (another terminal):

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal. Add your Groq API key in **Agent Config & APIs**.

## Important behavior
- The UI does not claim that a continuous autonomous loop is running. The runtime indicator reflects whether a user-triggered backend task is currently in progress.
- Dashboard metrics are calculated from the learner profile, roadmap mastery and completed assessments. Empty states are shown when no real data exists.
- Execution log entries are created when an actual UI/API action is initiated or completed in this browser session.
- The current backend exposes planner, diagnostic, grading, next-action, interview and tutor operations. It does not yet run a persistent background agent or schedule tasks autonomously.
- The command bar currently opens the AI Tutor / Co-pilot workspace; it is a navigation shortcut, not a general command parser.
- The API key is held in React state for the browser session and is not saved to localStorage.

## Knowledge base
Four curated Markdown documents are in `knowledge/`. The tutor embeds them using `sentence-transformers/all-MiniLM-L6-v2`, builds a FAISS inner-product index, retrieves relevant sections and passes those sections plus learner context to the Groq model through a LangGraph workflow.

## Validation
Python syntax checks passed for `api.py` and `rag.py`; JSX was parsed/transpiled with the installed TypeScript compiler. A full Vite production build could not be completed in this environment because the npm dependency cache was incomplete (`vite` was not installed and offline package retrieval was unavailable). Run `npm install && npm run build` locally to complete the production build check.

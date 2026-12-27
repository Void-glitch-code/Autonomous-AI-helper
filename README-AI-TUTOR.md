# Pathway Agent — Session, Resources & Interview Lab update

This patch keeps the approved v2.4 visual design. It adds product behavior without changing the visual system.

## Included

### New learner session
- The top-bar **New session** action asks for confirmation.
- It clears the current learner profile, roadmap, gaps, diagnostic counts, mastery, tutor transcript and interview session from this browser.
- It leaves the Groq API key in React memory so the learner does not need to re-enter it immediately.
- The reset is intentionally destructive for the active browser workspace. Export/archive/restore of multiple named learner profiles is not part of this patch.

### Learning resources
- New `resources.py` catalog maps roadmap stage titles/topics to free official documentation, courses, video lessons and practice roadmaps.
- New plans receive curated links automatically.
- Previously saved roadmap stages without links get a **Find learning resources** action.
- Links open in a new tab. The catalog is curated and static; availability and course content should be reviewed periodically.

### Interview Lab
- Interview formats: technical concepts, coding / DSA, ML systems design and behavioral.
- Difficulty: foundational, intermediate or advanced.
- Optional focus area, plus role, existing skills and diagnosed gaps.
- Follow-up questions adapt based on the previous answer.
- Each answer receives separate technical accuracy, depth and communication scores.
- Composite score is computed deterministically: 55% technical accuracy, 25% depth, 20% communication.
- Candidate sees strengths, improvements and a stronger sample answer.
- Finish generates a conservative readiness report, priority gaps and next study topics.
- Sessions are limited to 12 evaluated questions per report.

## Files changed

- `api.py`
- `models.py`
- `resources.py` (new)
- `frontend/src/App.jsx`
- `frontend/src/styles.css`
- `tests/test_api_contracts.py` (new)
- `requirements-dev.txt` (new)

## Apply

Copy the files into the matching locations in the existing project. Do not overwrite `.env`, the virtual environment, `node_modules`, the database, or unrelated agent/memory files.

Backend dependencies:

```powershell
pip install -r requirements-api.txt
```

Start backend:

```powershell
uvicorn api:app --reload
```

Frontend:

```powershell
cd frontend
npm run dev
```

## Offline API contract tests

```powershell
pip install -r requirements-dev.txt
pytest -q
```

The tests replace the model-call boundary with deterministic fixtures. They verify resource matching, interview start/evaluate/finish contracts, weighted score calculation and request validation without calling Groq.

## Live checks still required

The offline tests do not prove model quality, Groq availability, browser rendering or persistence under real user interaction. Before release, run:

1. Start a new learner session and verify every old roadmap/chat/interview value is cleared.
2. Generate a roadmap and inspect links for each stage; test both newly generated and previously saved roadmaps.
3. Run one interview of each question type and at least two difficulty levels.
4. Submit correct, partial, incorrect, blank-like and prompt-injection answers; verify calibrated feedback.
5. Complete an interview and inspect the readiness report.
6. Restart the browser and backend; confirm the expected persistence behavior.
7. Run the browser's production build (`npm run build`) on the user's Windows machine.

The interview workflow is request/response based. It does not persist interview sessions to a server-side database yet. The active interview exists in browser React state and is lost on refresh; the learner profile/roadmap remains in localStorage until New session clears it.

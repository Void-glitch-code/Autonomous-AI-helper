"""Offline API contract tests. No Groq calls are made."""
import sys
import types

import pytest
from fastapi.testclient import TestClient

# Offline tests replace api.ask, so the optional Groq SDK is not required here.
try:
    import groq  # noqa: F401
except ModuleNotFoundError:
    groq_stub = types.ModuleType("groq")
    class _GroqUnavailable:
        def __init__(self, *args, **kwargs):
            raise RuntimeError("Groq SDK is required only for live model requests.")
    groq_stub.Groq = _GroqUnavailable
    sys.modules["groq"] = groq_stub

from app.api.v1 import api 

client = TestClient(api.app)


def fake_ask(_key, _prompt, schema):
    samples = {
        "Quiz": {
            "questions": [
                {"skill": "Python fundamentals", "question": "Explain Python mutability."},
                {"skill": "Data structures", "question": "When would you use a hash map?"},
            ]
        },
        "Assessment": {
            "grades": [
                {"skill": "Python fundamentals", "score": 7, "feedback": "Good core explanation; add a concrete example."},
                {"skill": "Data structures", "score": 8, "feedback": "Correct trade-off; mention average-case complexity."},
            ],
            "gaps": ["mutability edge cases", "hash collision handling"],
        },
        "Plan": {
            "stages": [{
                "title": "Python and Data Structures",
                "why": "Build reliable programming foundations.",
                "topics": ["Python", "mutability", "hash maps", "complexity"],
                "project": "Build a small indexed contact book.",
                "hours": 12,
            }]
        },
        "Review": {"score": 9, "issues": []},
        "InterviewQuestion": {
            "skill": "model evaluation",
            "question": "Explain precision, recall and their trade-off.",
            "difficulty": "intermediate",
            "question_type": "technical",
            "evaluation_focus": ["definitions", "trade-offs", "example"],
        },
        "InterviewEvaluation": {
            "technical_accuracy": 8,
            "depth": 7,
            "communication": 9,
            "strengths": ["Correct definitions"],
            "improvements": ["Add a concrete imbalanced-data example"],
            "model_answer": "Precision measures positive prediction quality; recall measures positive coverage.",
            "follow_up_question": "How would you choose a threshold for an imbalanced dataset?",
            "follow_up_reason": "Probe applied decision-making.",
        },
        "InterviewReport": {
            "summary": "Good fundamentals; strengthen applied reasoning.",
            "overall_readiness": "developing",
            "strengths": ["Clear definitions"],
            "priority_gaps": ["Threshold selection"],
            "recommended_topics": ["Confusion matrix", "PR curves"],
            "next_steps": ["Practice an imbalanced classification case."],
        },
    }
    return schema.model_validate(samples[schema.__name__]).model_dump()


@pytest.fixture(autouse=True)
def patch_model(monkeypatch):
    monkeypatch.setattr(api, "ask", fake_ask)


def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_resource_recommendations_are_ranked_and_safe_urls():
    response = client.post("/api/resources", json={
        "stage": {"title": "Machine Learning Foundations", "topics": ["classification", "model evaluation"]}
    })
    assert response.status_code == 200
    items = response.json()["resources"]
    assert len(items) >= 2
    assert len({item["id"] for item in items}) == len(items)
    assert all(item["url"].startswith("https://") for item in items)


def test_interview_lifecycle():
    headers = {"X-Key": "offline-test-key"}
    start = client.post("/api/interview/start", headers=headers, json={
        "goal": "AI / ML Engineer", "skills": "Python, scikit-learn",
        "gaps": ["model evaluation"], "difficulty": "intermediate",
        "question_type": "technical",
    })
    assert start.status_code == 200
    question = start.json()

    evaluation = client.post("/api/interview/evaluate", headers=headers, json={
        "goal": "AI / ML Engineer", "skills": "Python, scikit-learn",
        "gaps": ["model evaluation"], "question": question["question"],
        "skill": question["skill"], "difficulty": "intermediate",
        "question_type": "technical",
        "answer": "Precision is TP/(TP+FP), recall is TP/(TP+FN).",
        "prior_turns": [],
    })
    assert evaluation.status_code == 200
    result = evaluation.json()
    assert result["score"] == 8.0
    assert result["follow_up_question"]
    assert result["strengths"] and result["improvements"]

    report = client.post("/api/interview/finish", headers=headers, json={
        "goal": "AI / ML Engineer",
        "turns": [{"question": question["question"], "answer": "...", "score": result["score"]}],
    })
    assert report.status_code == 200
    assert report.json()["questions_answered"] == 1
    assert report.json()["average_score"] == result["score"]


def test_invalid_interview_payloads_are_rejected():
    headers = {"X-Key": "offline-test-key"}
    bad_start = client.post("/api/interview/start", headers=headers, json={
        "goal": "", "difficulty": "expert", "question_type": "random",
    })
    assert bad_start.status_code == 422
    empty_report = client.post("/api/interview/finish", headers=headers, json={
        "goal": "AI / ML Engineer", "turns": [],
    })
    assert empty_report.status_code == 422



def test_complete_learning_and_interview_run_without_external_model_calls(monkeypatch):
    """Exercise diagnostic -> grading -> roadmap critic -> mastery -> interview."""
    headers = {"X-Key": "offline-test-key"}
    seen = []

    def tracked_fake_ask(key, prompt, schema):
        seen.append((key, schema.__name__))
        return fake_ask(key, prompt, schema)

    monkeypatch.setattr(api, "ask", tracked_fake_ask)

    diagnostic = client.post("/api", headers=headers, json={
        "action": "quiz",
        "data": {"goal": "AI / ML Engineer", "skills": "Python, NumPy"},
    })
    assert diagnostic.status_code == 200
    questions = diagnostic.json()["questions"]
    assert len(questions) == 2

    baseline_grade = client.post("/api", headers=headers, json={
        "action": "grade",
        "data": {"pairs": [
            {**q, "answer": "Python objects can be mutable or immutable."}
            for q in questions
        ]},
    })
    assert baseline_grade.status_code == 200
    grade = baseline_grade.json()
    assert grade["grades"] and grade["gaps"]

    roadmap = client.post("/api", headers=headers, json={
        "action": "plan",
        "data": {
            "goal": "AI / ML Engineer",
            "skills": "Python, NumPy",
            "hours_per_week": 10,
            "gaps": grade["gaps"],
        },
    })
    assert roadmap.status_code == 200
    stages = roadmap.json()["stages"]
    assert stages and stages[0]["resources"]
    # This catches the previously broken critic call: it must receive the API key.
    assert ("offline-test-key", "Review") in seen

    mastery_questions = client.post("/api", headers=headers, json={
        "action": "quiz",
        "data": stages[0],
    })
    assert mastery_questions.status_code == 200
    mastery_grade = client.post("/api", headers=headers, json={
        "action": "grade",
        "data": {"pairs": [
            {**q, "answer": "A concise answer with an example and trade-off."}
            for q in mastery_questions.json()["questions"]
        ]},
    })
    assert mastery_grade.status_code == 200
    assert len(mastery_grade.json()["grades"]) == 2

    start = client.post("/api/interview/start", headers=headers, json={
        "goal": "AI / ML Engineer", "skills": "Python, NumPy",
        "gaps": grade["gaps"], "difficulty": "intermediate",
        "question_type": "technical",
    })
    assert start.status_code == 200
    evaluation = client.post("/api/interview/evaluate", headers=headers, json={
        "goal": "AI / ML Engineer", "skills": "Python, NumPy",
        "gaps": grade["gaps"], "question": start.json()["question"],
        "skill": start.json()["skill"], "difficulty": "intermediate",
        "question_type": "technical",
        "answer": "Precision is TP/(TP+FP), recall is TP/(TP+FN).",
        "prior_turns": [],
    })
    assert evaluation.status_code == 200
    report = client.post("/api/interview/finish", headers=headers, json={
        "goal": "AI / ML Engineer",
        "turns": [{"question": start.json()["question"], "answer": "Answer", "score": evaluation.json()["score"]}],
    })
    assert report.status_code == 200
    assert report.json()["questions_answered"] == 1



def test_tutor_endpoint_contract_used_by_tutor_and_copilot(monkeypatch):
    import sys
    import types

    captured = {}
    rag_stub = types.ModuleType("rag")

    def fake_ask_tutor(**kwargs):
        captured.update(kwargs)
        return {
            "answer": "Precision measures the quality of positive predictions.",
            "sources": [{"id": "S1", "document": "ml_foundations.md", "section": "Evaluation"}],
            "grounded": True,
        }

    rag_stub.ask_tutor = fake_ask_tutor
    monkeypatch.setitem(sys.modules, "rag", rag_stub)

    response = client.post("/api/tutor", headers={"X-Key": "offline-test-key"}, json={
        "query": "Explain precision.",
        "learner_context": {"goal": "AI / ML Engineer", "current_stage": "Model Evaluation"},
        "history": [{"role": "user", "content": "I am revising classification metrics."}],
    })
    assert response.status_code == 200
    assert response.json()["grounded"] is True
    assert response.json()["sources"][0]["id"] == "S1"
    assert captured["query"] == "Explain precision."
    assert captured["learner_context"]["current_stage"] == "Model Evaluation"
    assert captured["history"][0]["role"] == "user"

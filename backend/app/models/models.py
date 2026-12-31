from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class Strict(BaseModel):
    model_config = ConfigDict(extra="forbid")  # required by strict mode


class Question(Strict):
    skill: str
    question: str

class Quiz(Strict):
    questions: list[Question]

class Grade(Strict):
    skill: str
    score: int  # 0-10
    feedback: str

class Assessment(Strict):
    grades: list[Grade]
    gaps: list[str]

class Stage(Strict):
    title: str
    why: str
    topics: list[str]
    project: str
    hours: int

class Plan(Strict):
    stages: list[Stage]

class Review(Strict):
    score: int  # 0-10
    issues: list[str]


class Decision(Strict):
    action: Literal["quiz", "resources", "replan", "interview", "stop"]
    stage: int
    reason: str

class Feedback(Strict):
    score: int
    strengths: str
    improve: str
    model_answer: str
    next_question: str


class InterviewQuestion(Strict):
    skill: str
    question: str
    difficulty: Literal["foundational", "intermediate", "advanced"]
    question_type: Literal["technical", "coding", "ml_systems", "behavioral"]
    evaluation_focus: list[str]

class InterviewEvaluation(Strict):
    technical_accuracy: int = Field(ge=0, le=10)
    depth: int = Field(ge=0, le=10)
    communication: int = Field(ge=0, le=10)
    strengths: list[str]
    improvements: list[str]
    model_answer: str
    follow_up_question: str
    follow_up_reason: str

class InterviewReport(Strict):
    summary: str
    overall_readiness: Literal["needs_work", "developing", "interview_ready"]
    strengths: list[str]
    priority_gaps: list[str]
    recommended_topics: list[str]
    next_steps: list[str]

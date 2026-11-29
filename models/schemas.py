from pydantic import BaseModel, Field


class InterviewConfig(BaseModel):
    job_role: str
    interview_type: str
    difficulty: str
    number_of_questions: int = Field(ge=1, le=10)

class AnswerSubmission(BaseModel):
    job_role: str
    interview_type: str
    difficulty: str
    question: str
    answer: str
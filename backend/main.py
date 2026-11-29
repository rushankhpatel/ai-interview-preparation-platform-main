from fastapi import FastAPI, HTTPException
from models.schemas import InterviewConfig, AnswerSubmission
from core.question_generator import generate_interview_questions
from core.answer_evaluator import evaluate_interview_answer
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI Interview Preparation Platform API is running"}


@app.post("/api/interview/config")
def create_interview_config(config: InterviewConfig):
    return {
        "message": "Interview configuration received successfully",
        "config": config,
    }

@app.post("/api/generate-questions")
def generate_questions(config: InterviewConfig):
    try:
        questions = generate_interview_questions(
            config.job_role,
            config.interview_type,
            config.difficulty,
            config.number_of_questions,
        )

        return {
            "message": "Interview questions generated successfully",
            "questions": questions,
        }

    except ValueError as error:
        raise HTTPException(
            status_code=502,
            detail=str(error),
        )

    except RuntimeError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error),
        )

    except Exception as error:
        print(f"Unexpected question generation error: {error}")

        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred while generating questions",
        )


@app.post("/api/evaluate-answer")
def evaluate_answer(submission: AnswerSubmission):
    try:
        evaluation = evaluate_interview_answer(
            submission.job_role,
            submission.interview_type,
            submission.difficulty,
            submission.question,
            submission.answer,
        )

        return {
            "message": "Answer evaluated successfully",
            "evaluation": evaluation,
        }

    except ValueError as error:
        raise HTTPException(
            status_code=502,
            detail=str(error),
        )

    except RuntimeError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error),
        )

    except Exception as error:
        print(f"Unexpected answer evaluation error: {error}")

        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred while evaluating the answer",
        )
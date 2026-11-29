import json

from ai.llm_client import client
from ai.prompts import create_answer_evaluation_prompt


def evaluate_interview_answer(
    job_role,
    interview_type,
    difficulty,
    question,
    answer,
):
    prompt = create_answer_evaluation_prompt(
        job_role,
        interview_type,
        difficulty,
        question,
        answer,
    )

    try:
        response = client.models.generate_content(
            model="gemini-3.1-flash-lite",
            contents=prompt,
        )

        # Make sure Gemini returned a valid response
        if not response or not response.text:
            raise ValueError("Gemini returned an empty response")

        try:
            evaluation = json.loads(response.text)
        except json.JSONDecodeError:
            raise ValueError("Gemini returned an invalid JSON response")

        # Make sure the evaluation is a JSON object
        if not isinstance(evaluation, dict):
            raise ValueError("Gemini evaluation must be a JSON object")

        # Make sure the required evaluation fields exist
        required_fields = [
            "score",
            "strengths",
            "weaknesses",
            "improvement_suggestions",
            "improved_answer",
        ]

        missing_fields = [field for field in required_fields if field not in evaluation]

        if missing_fields:
            raise ValueError(
                "Gemini evaluation is missing required fields: "
                + ", ".join(missing_fields)
            )

        return evaluation

    except ValueError:
        # Keep validation errors unchanged
        raise

    except Exception as error:
        print(f"Error while evaluating interview answer: {error}")

        raise RuntimeError(
            "Unable to evaluate the interview answer using the AI service"
        ) from error

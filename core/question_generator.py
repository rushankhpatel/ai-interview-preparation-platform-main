import json

from ai.llm_client import client
from ai.prompts import create_question_generation_prompt


def generate_interview_questions(
    job_role, interview_type, difficulty, number_of_questions
):
    prompt = create_question_generation_prompt(
        job_role,
        interview_type,
        difficulty,
        number_of_questions,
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
            questions = json.loads(response.text)
        except json.JSONDecodeError:
            raise ValueError("Gemini returned an invalid JSON response")

        # Make sure the response is a list of questions
        if not isinstance(questions, list):
            raise ValueError("Gemini response must contain a list of questions")

        # Make sure questions were actually generated
        if len(questions) == 0:
            raise ValueError("Gemini returned an empty question list")

        return questions

    except ValueError:
        # Keep our own validation errors unchanged
        raise

    except Exception as error:
        print(f"Error while generating interview questions: {error}")

        raise RuntimeError(
            "Unable to generate interview questions from the AI service"
        ) from error

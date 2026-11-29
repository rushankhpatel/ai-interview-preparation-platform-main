def create_question_generation_prompt(
    job_role, interview_type, difficulty, number_of_questions
):
    prompt = f"""
You are an experienced professional interviewer.

Generate exactly {number_of_questions} interview questions for a candidate.

Job Role: {job_role}
Interview Type: {interview_type}
Difficulty Level: {difficulty}

Requirements:
- Generate questions relevant to the specified job role.
- Match the questions to the specified interview type.
- Match the complexity to the specified difficulty level.
- Do not provide answers or explanations.
- Do not repeat questions.
- Keep each question clear and suitable for a real job interview.

Return the result as valid JSON using exactly this structure:

[
  {{
    "id": 1,
    "question": "First interview question"
  }},
  {{
    "id": 2,
    "question": "Second interview question"
  }}
]

Return only valid JSON.
Do not include markdown code blocks.
Do not include any text before or after the JSON.
"""

    return prompt


def create_answer_evaluation_prompt(
    job_role, interview_type, difficulty, question, answer
):
    prompt = f"""
You are an experienced professional interviewer evaluating a candidate's interview answer.

Evaluate the candidate's answer based on the following interview context:

Job Role: {job_role}
Interview Type: {interview_type}
Difficulty Level: {difficulty}

Interview Question:
{question}

Candidate Answer:
{answer}

Evaluation Requirements:
- Evaluate how accurately and completely the candidate answered the question.
- Consider the expected knowledge level for the specified difficulty.
- Consider relevance, clarity, and correctness.
- Give a score from 0 to 10.
- Identify the main strengths of the answer.
- Identify weaknesses or missing important points.
- Provide specific suggestions for improvement.
- Provide an example of an improved answer suitable for the interview level.

Return the result as valid JSON using exactly this structure:

{{
  "score": 8,
  "strengths": [
    "First strength",
    "Second strength"
  ],
  "weaknesses": [
    "First weakness",
    "Second weakness"
  ],
  "improvement_suggestions": [
    "First suggestion",
    "Second suggestion"
  ],
  "improved_answer": "Example of a stronger interview answer"
}}

Return only valid JSON.
Do not include markdown code blocks.
Do not include any text before or after the JSON.
"""

    return prompt

# AI Interview Preparation Platform

An AI-powered interview preparation platform that helps users practice job interviews, receive instant AI-generated feedback, and improve their interview performance.

The platform generates personalized interview questions based on the user's job role, experience level, interview type, and preferred number of questions. Each answer is evaluated by AI, providing a score, strengths, weaknesses, improvement suggestions, and an improved version of the answer.

---

## Features

- AI-generated interview questions
- Custom job role support with suggested roles
- Multiple interview types:
  - Technical
  - HR
  - Mixed
- Multiple experience levels:
  - Beginner
  - Intermediate
  - Experienced
- Configurable number of interview questions
- One-question-at-a-time interview experience
- AI-powered answer evaluation
- Score for every answer
- Strength analysis
- Weakness identification
- Personalized improvement suggestions
- AI-generated improved answers
- Interview progress tracking
- Overall interview score calculation
- Detailed question-by-question results
- Practice Again option with previous settings
- Start New Interview option
- Loading states and duplicate submission prevention
- Backend and AI service error handling
- Input validation and edge-case handling
- Local storage for interview session data
- Responsive and modern user interface

---

## Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Python
- FastAPI
- Uvicorn
- Pydantic

### AI Integration

- Google Gemini API
- Google Gen AI Python SDK

### Other Tools

- python-dotenv
- LocalStorage
- Git
- GitHub

---

## Project Structure

```text
AI_INTERVIEW_PREPARATION_PLATFORM/
│
├── ai/
│   ├── llm_client.py
│   └── prompts.py
│
├── backend/
│   └── main.py
│
├── core/
│   ├── answer_evaluator.py
│   └── question_generator.py
│
├── frontend/
│   ├── app.js
│   ├── index.html
│   ├── interview.html
│   ├── interview.js
│   ├── results.html
│   ├── results.js
│   └── style.css
│
├── models/
│   └── schemas.py
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

---

## How It Works

1. The user selects or enters a job role.
2. The user chooses an experience level.
3. The user selects an interview type.
4. The user selects the number of questions.
5. The frontend sends the interview configuration to the FastAPI backend.
6. The backend uses the Gemini API to generate personalized interview questions.
7. Questions are displayed one at a time.
8. The user submits an answer to each question.
9. The answer is sent to the backend for AI evaluation.
10. Gemini evaluates the answer and returns:
    - Score
    - Strengths
    - Weaknesses
    - Improvement suggestions
    - Improved answer
11. The user continues through all interview questions.
12. After completing the interview, the platform calculates the overall score.
13. The Results page displays detailed feedback for the complete interview.
14. The user can practice again with the same settings or start a new interview.

---

## Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

Move into the project directory:

```bash
cd AI_INTERVIEW_PREPARATION_PLATFORM
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

### 3. Activate the Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

macOS/Linux:

```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Environment Variables

Create a `.env` file in the project root.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Do not upload the `.env` file to GitHub.

The project `.gitignore` excludes `.env` to help protect API credentials.

---

## Run the Backend

From the project root, run:

```bash
uvicorn backend.main:app --reload
```

The FastAPI backend will run locally on port `8000`.

You can also access FastAPI's interactive API documentation by opening `/docs` on the backend server.

---

## Run the Frontend

Open a second terminal and serve the `frontend` directory using a local development server.

For example, if you use the VS Code Live Server extension, open:

```text
frontend/index.html
```

and click **Open with Live Server**.

Make sure the FastAPI backend is running before starting an interview.

---

## API Endpoints

### Health Check

```text
GET /
```

Checks whether the API is running.

### Interview Configuration

```text
POST /api/interview/config
```

Accepts interview configuration data.

### Generate Interview Questions

```text
POST /api/generate-questions
```

Generates AI-powered interview questions based on:

- Job role
- Interview type
- Difficulty or experience level
- Number of questions

### Evaluate Interview Answer

```text
POST /api/evaluate-answer
```

Evaluates a user's interview answer and returns AI-generated feedback.

---

## Error Handling

The platform includes handling for:

- AI service failures
- Empty AI responses
- Invalid AI-generated JSON
- Invalid AI response structures
- Missing evaluation fields
- Backend connection failures
- Unexpected server errors
- Missing interview data
- Corrupted local storage data
- Empty answer submissions
- Duplicate submissions while requests are processing

---

## Security

The Gemini API key is stored in a `.env` file and is accessed only by the backend.

The `.env` file should never be committed to GitHub or exposed in frontend JavaScript.

Before publishing the project, always verify that sensitive environment variables are excluded from Git tracking.

---

## Future Improvements

Possible future improvements include:

- Interview history
- Performance analytics dashboard
- Progress tracking across multiple interviews
- User authentication
- Database integration
- Voice-based interview practice
- Speech-to-text answers
- AI interviewer voice responses
- Resume-based personalized interview questions

---

## Screenshots

Screenshots of the platform can be added here after final deployment.

### Interview Setup

<!-- Add setup page screenshot here -->

### Interview Session

<!-- Add interview page screenshot here -->

### AI Feedback

<!-- Add AI feedback screenshot here -->

### Interview Results

<!-- Add results page screenshot here -->

---

## Author

Developed by **Prit**

---

## Project Status

The core AI Interview Preparation Platform is complete and tested locally.

The next stage is deployment and final live testing.
// Safely read JSON data from localStorage
function getLocalStorageData(key) {
    try {
        const data = localStorage.getItem(key);

        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error(`Invalid localStorage data for ${key}:`, error);

        localStorage.removeItem(key);

        return null;
    }
}


// Get interview data from localStorage
const questions = getLocalStorageData("interviewQuestions");



const interviewConfig = getLocalStorageData("interviewConfig");
// Get HTML elements
const questionText = document.getElementById("questionText");
const questionProgress = document.getElementById("questionProgress");
const answerInput = document.getElementById("answerInput");
const submitAnswerBtn = document.getElementById("submitAnswerBtn");
const feedbackContent = document.getElementById("feedbackContent");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");

let currentQuestionIndex = 0;
let interviewResults = [];


// Check if interview data is available
if (
    !questions ||
    !Array.isArray(questions) ||
    questions.length === 0 ||
    !interviewConfig
) {
    questionText.textContent =
        "Interview data is missing. Please start a new interview.";

    questionProgress.textContent = "No Interview Data";

    answerInput.disabled = true;
    submitAnswerBtn.disabled = true;
} else {
    displayQuestion();
}


// Display the current question
function displayQuestion() {
    questionText.textContent = questions[currentQuestionIndex].question;

    questionProgress.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;
}

submitAnswerBtn.addEventListener("click", async function () {
    const answer = answerInput.value.trim();

    if (!answer) {
        alert("Please enter your answer before submitting.");
        return;
    }

    const submission = {
        job_role: interviewConfig.job_role,
        interview_type: interviewConfig.interview_type,
        difficulty: interviewConfig.difficulty,
        question: questions[currentQuestionIndex].question,
        answer: answer
    };

    

    try {
        submitAnswerBtn.disabled = true;
        submitAnswerBtn.textContent = "Evaluating...";

        const response = await fetch(
            "http://127.0.0.1:8000/api/evaluate-answer",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(submission)
            }
        );

        if (!response.ok) {
            let errorMessage = "Unable to evaluate your answer.";

            try {
                const errorData = await response.json();

                if (errorData.detail) {
                    errorMessage = errorData.detail;
                }
            } catch (error) {
                console.error("Could not read backend error response:", error);
            }

            throw new Error(errorMessage);
        }

        const data = await response.json();

        

        const evaluation = data.evaluation;
        interviewResults.push({
            question: questions[currentQuestionIndex].question,
            answer: answer,
            evaluation: evaluation
        });

        
        feedbackContent.innerHTML = `
    <div class="feedback-item">
        <h3>Score</h3>
        <p>${evaluation.score} / 10</p>
    </div>

    <div class="feedback-item">
        <h3>Strengths</h3>
        <ul>
            ${evaluation.strengths
                .map(item => `<li>${item}</li>`)
                .join("")}
        </ul>
    </div>

    <div class="feedback-item">
        <h3>Weaknesses</h3>
        <ul>
            ${evaluation.weaknesses
                .map(item => `<li>${item}</li>`)
                .join("")}
        </ul>
    </div>

    <div class="feedback-item">
        <h3>How to Improve</h3>
        <ul>
            ${evaluation.improvement_suggestions
                .map(item => `<li>${item}</li>`)
                .join("")}
        </ul>
    </div>

    <div class="feedback-item">
        <h3>Improved Answer</h3>
        <p>${evaluation.improved_answer}</p>
    </div>
`;

        nextQuestionBtn.style.display = "block";
        feedbackContent.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        console.error("Error:", error);

        if (error instanceof TypeError) {
            feedbackContent.textContent =
                "Unable to connect to the server. Make sure the backend server is running.";
        } else {
            feedbackContent.textContent =
                `${error.message} Please try again.`;
        }
    }
    finally {
        submitAnswerBtn.disabled = false;
        submitAnswerBtn.textContent = "Submit Answer";
    }
});

nextQuestionBtn.addEventListener("click", function () {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        answerInput.value = "";

        feedbackContent.textContent =
            "Your feedback will appear here after submitting your answer.";

        nextQuestionBtn.style.display = "none";

        displayQuestion();
    } else {
        localStorage.setItem(
            "interviewResults",
            JSON.stringify(interviewResults)
        );

        window.location.href = "results.html";
    }

});
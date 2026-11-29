
// Safely load interview results from localStorage
let interviewResults = [];

try {
    const savedResults = localStorage.getItem("interviewResults");

    interviewResults = savedResults
        ? JSON.parse(savedResults)
        : [];

    // Make sure the stored results are an array
    if (!Array.isArray(interviewResults)) {
        interviewResults = [];
    }

} catch (error) {
    console.error("Invalid interview results data:", error);

    localStorage.removeItem("interviewResults");

    interviewResults = [];
}


// Get HTML elements
const overallScore = document.getElementById("overallScore");
const questionsAnswered = document.getElementById("questionsAnswered");
const questionResults = document.getElementById("questionResults");
const practiceAgainBtn = document.getElementById("practiceAgainBtn");
const newInterviewBtn = document.getElementById("newInterviewBtn");


// Keep only valid interview results
const validResults = interviewResults.filter(result => {
    return (
        result &&
        result.question &&
        result.answer &&
        result.evaluation &&
        typeof result.evaluation === "object"
    );
});


// Display number of answered questions
questionsAnswered.textContent = validResults.length;


// Calculate overall score
if (validResults.length > 0) {
    const totalScore = validResults.reduce(
        (total, result) => {
            const score = Number(result.evaluation.score);

            return total + (
                Number.isFinite(score) ? score : 0
            );
        },
        0
    );

    const averageScore =
        totalScore / validResults.length;

    overallScore.textContent =
        `${ averageScore.toFixed(1) } / 10`;

} else {
    overallScore.textContent = "0 / 10";
}


// Display individual question results
validResults.forEach((result, index) => {
    const resultCard = document.createElement("div");

    resultCard.classList.add("question-result-card");

    // Safely get evaluation data
    const evaluation = result.evaluation;

    const score =
        Number.isFinite(Number(evaluation.score))
            ? Number(evaluation.score)
            : 0;

    const strengths =
        Array.isArray(evaluation.strengths)
            ? evaluation.strengths
            : [];

    const weaknesses =
        Array.isArray(evaluation.weaknesses)
            ? evaluation.weaknesses
            : [];

    const improvementSuggestions =
        Array.isArray(evaluation.improvement_suggestions)
            ? evaluation.improvement_suggestions
            : [];

    const improvedAnswer =
        evaluation.improved_answer ||
        "No improved answer available.";


    // Display result card
    resultCard.innerHTML = `
        <h2>Question ${index + 1}</h2>

        <h3>Question</h3>
        <p>${result.question}</p>

        <h3>Your Answer</h3>
        <p>${result.answer}</p>

        <h3>Score</h3>
        <p>${score} / 10</p>

        <h3>Strengths</h3>
        <ul>
            ${strengths
            .map(item => `<li>${item}</li>`)
            .join("")}
        </ul>

        <h3>Weaknesses</h3>
        <ul>
            ${weaknesses
            .map(item => `<li>${item}</li>`)
            .join("")}
        </ul>

        <h3>How to Improve</h3>
        <ul>
            ${improvementSuggestions
            .map(item => `<li>${item}</li>`)
            .join("")}
        </ul>

        <h3>Improved Answer</h3>
        <p>${improvedAnswer}</p>
    `;

    questionResults.appendChild(resultCard);
});


// Practice again with the same interview configuration
practiceAgainBtn.addEventListener("click", function () {
    localStorage.removeItem("interviewQuestions");
    localStorage.removeItem("interviewResults");

    window.location.href = "index.html";
});


// Start a completely new interview
newInterviewBtn.addEventListener("click", function () {
    localStorage.removeItem("interviewQuestions");
    localStorage.removeItem("interviewConfig");
    localStorage.removeItem("interviewResults");

    window.location.href = "index.html";
});


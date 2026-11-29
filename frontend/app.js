// Load previous interview configuration if available
const savedConfig = JSON.parse(
    localStorage.getItem("interviewConfig")
);

if (savedConfig) {
    document.getElementById("jobRole").value =
        savedConfig.job_role || "";

    document.getElementById("experienceLevel").value =
        savedConfig.difficulty || "";

    document.getElementById("interviewType").value =
        savedConfig.interview_type || "";

    document.getElementById("questionCount").value =
        savedConfig.number_of_questions || "";
}

const interviewForm = document.getElementById("interviewForm");
const startInterviewBtn = interviewForm.querySelector('button[type="submit"]');

interviewForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const jobRole = document.getElementById("jobRole").value.trim();
    const difficulty = document.getElementById("experienceLevel").value;
    const interviewType = document.getElementById("interviewType").value;
    const questionCount = document.getElementById("questionCount").value;

    const interviewConfig = {
        job_role: jobRole,
        interview_type: interviewType,
        difficulty: difficulty,
        number_of_questions: Number(questionCount)
    };

    try {
        startInterviewBtn.disabled = true;
        startInterviewBtn.textContent = "Generating Questions...";

        const response = await fetch(
            "http://127.0.0.1:8000/api/generate-questions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(interviewConfig)
            }
        );

        if (!response.ok) {
            let errorMessage = "Unable to generate interview questions.";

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

        // Save generated questions
        localStorage.setItem(
            "interviewQuestions",
            JSON.stringify(data.questions)
        );

        // Save interview configuration
        localStorage.setItem(
            "interviewConfig",
            JSON.stringify(interviewConfig)
        );

        // Open the interview page
        window.location.href = "interview.html";

    } catch (error) {
        console.error("Error:", error);

        if (error instanceof TypeError) {
            alert(
                "Unable to connect to the server. Make sure the backend server is running."
            );
        } else {
            alert(error.message);
        }

    } finally {
        startInterviewBtn.disabled = false;
        startInterviewBtn.textContent = "Start Interview";
    }
});
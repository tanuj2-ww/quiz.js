
const quizQuestions = [
    {
        question: "What is my full name?",
        answer: "tanuj maan"
    },
    {
        question: "Which course am I studying?",
        answer: "bca cybersecurity"
    },
    {
        question: "Which university do I attend?",
        answer: "k.r. mangalam university"
    },
    {
        question: "In which year did I start my course?",
        answer: "2026"
    },
    {
        question: "What is my graduation year?",
        answer: "2029"
    },
    {
        question: "Which programming language am I learning?",
        answer: "python"
    },
    {
        question: "What is my GitHub username?",
        answer: "tanuj2-ww"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer === null) {
            userAnswer = "";
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct Answer!");
            score++;
        } else {
            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Over! Your score is " + score + " out of " + quizQuestions.length);
}

runQuiz();

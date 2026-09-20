import express from "express";

const router = express.Router();

const triviaQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris",
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars",
    },
    {
        question: "What is the largest mammal in the world?",
        answer: "Blue whale",
    },
];

let currentQuestion = 0;
let score = 0;


// GET /quiz
// Start the quiz
router.get("/", (req, res) => {
    currentQuestion = 0;
    score = 0;

    res.json({
        question: triviaQuestions[currentQuestion].question
    });
});


// POST /quiz
// Submit an answer
router.post("/", (req, res) => {
    const userAnswer = req.body.answer;

    const correctAnswer = triviaQuestions[currentQuestion].answer;

    let message;

    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
        score++;
        message = "Correct answer!";
    } else {
        message = `Incorrect! The correct answer is ${correctAnswer}`;
    }

    currentQuestion++;

    if (currentQuestion < triviaQuestions.length) {
        return res.json({
            message: message,
            score: score,
            nextQuestion: triviaQuestions[currentQuestion].question
        });
    }

    res.json({
        message: message,
        score: score,
        nextQuestion: "Quiz finished!"
    });
});

// GET /quiz/score
// Display final score
router.get("/score", (req, res) => {
    res.json({
        message: "Quiz finished!",
        score: `${score}/${triviaQuestions.length}`
    });
});

export default router;
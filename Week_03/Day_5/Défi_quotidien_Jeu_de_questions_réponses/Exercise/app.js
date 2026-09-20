import express from "express";
import quizRouter from "./routes/quiz.js";

const app = express();

app.use(express.json());

app.use("/quiz", quizRouter);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
import express from "express";
import todoRouter from "./routes/todos.js";

const app = express();

app.use(express.json());

app.use("/todos", todoRouter);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
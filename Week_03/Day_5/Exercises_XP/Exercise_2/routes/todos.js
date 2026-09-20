import express from "express";

const router = express.Router();

// Sample in-memory database
const todos = [];

// Get all to-do items
router.get("/", (req, res) => {
    res.json(todos);
});

// Add a new to-do item
router.post("/", (req, res) => {
    const todo = {
        id: todos.length + 1,
        title: req.body.title
    };

    todos.push(todo);

    res.status(201).json(todo);
});

// Update a to-do item by ID
router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const todo = todos.find(todo => todo.id === id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todo.title = req.body.title;

    res.json(todo);
});

// Delete a to-do item by ID
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = todos.findIndex(todo => todo.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    const deletedTodo = todos.splice(index, 1);

    res.json(deletedTodo[0]);
});

export default router;
import express from "express";

const router = express.Router();

// Sample in-memory database
const book = [];

// Get all to-do items
router.get("/", (req, res) => {
    res.json(book
    
    );
});

// Add a new to-do item
router.post("/", (req, res) => {
    const book = {
        id: book
    .length + 1,
        title: req.body.title
    };

    book
.push(book);

    res.status(201).json(book);
});

// Update a to-do item by ID
router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const book = book
.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({ message: "book not found" });
    }

    book.title = req.body.title;

    res.json(book);
});

// Delete a to-do item by ID
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = book
.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "book not found" });
    }

    const deletedbook = book
.splice(index, 1);

    res.json(deletedbook[0]);
});

export default router;
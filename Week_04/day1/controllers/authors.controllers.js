import Author from '../models/Author.js';
import Book from '../models/Book.js';

export const getAuthors = async (req, res) => {
    try {
        const authors = await Author.find();

        res.status(200).json(authors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAuthorById = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);

        if (!author) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.status(200).json(author);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createAuthor = async (req, res) => {
    try {
        const author = await Author.create(req.body);

        res.status(201).json(author);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updateAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!author) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.status(200).json(author);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteAuthor = async (req, res) => {
    try {
        const bookUsesAuthor = await Book.exists({ author: req.params.id });
        if (bookUsesAuthor) {
            return res.status(400).json({
                message: 'This author cannot be deleted while books reference it'
            });
        }

        const author = await Author.findByIdAndDelete(req.params.id);

        if (!author) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.status(200).json({ message: 'Author deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

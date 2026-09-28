import Book from '../models/Book.js';
import Borrowing from '../models/Borrowing.js';

export const getBooks = async (req, res) => {
    try {
        const books = await Book.find()
            .populate('author')
            .populate('category');

        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
            .populate('author')
            .populate('category');

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createBook = async (req, res) => {
    try {
        const {
            title,
            isbn,
            publicationYear,
            quantity,
            author,
            category
        } = req.body;
        const quantityValue = Number(quantity);

        if (!Number.isInteger(quantityValue) || quantityValue <= 0) {
            return res.status(400).json({ message: 'Quantity must be a positive integer' });
        }

        // Vérifier si le livre existe déjà
        const existingBook = await Book.findOne({ isbn });

        if (existingBook) {
            existingBook.quantity += quantityValue;
            existingBook.availableQuantity += quantityValue;

            await existingBook.save();

            return res.status(200).json({
                message: 'Book already exists. Quantity updated.',
                book: existingBook
            });
        }

        // Sinon, créer un nouveau livre
        const book = await Book.create({
            title,
            isbn,
            publicationYear,
            quantity: quantityValue,
            availableQuantity: quantityValue,
            author,
            category
        });

        res.status(201).json({
            message: 'Book created successfully',
            book
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const updateBook = async (req, res) => {
    try {
        const currentBook = await Book.findById(req.params.id);

        if (!currentBook) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const updates = { ...req.body };
        if (updates.quantity !== undefined) {
            const quantityValue = Number(updates.quantity);
            if (!Number.isInteger(quantityValue) || quantityValue < 0) {
                return res.status(400).json({ message: 'Quantity must be a non-negative integer' });
            }
            const borrowedCopies = currentBook.quantity - currentBook.availableQuantity;
            if (quantityValue < borrowedCopies) {
                return res.status(400).json({
                    message: `Quantity cannot be lower than borrowed copies (${borrowedCopies})`
                });
            }
            updates.quantity = quantityValue;
            updates.availableQuantity = quantityValue - borrowedCopies;
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        ).populate('author').populate('category');

        res.status(200).json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteBook = async (req, res) => {
    try {
        const activeBorrowing = await Borrowing.exists({
            book: req.params.id,
            status: { $ne: 'returned' }
        });

        if (activeBorrowing) {
            return res.status(400).json({
                message: 'This book cannot be deleted while it has an active borrowing'
            });
        }

        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

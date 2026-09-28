import Borrowing from '../models/Borrowing.js';
import Book from '../models/Book.js';
import User from '../models/User.js';


export const updateOverdueBorrowings = async () => {
    try {
        const result = await Borrowing.updateMany(
            {
                status: 'borrowed',
                dueDate: { $lt: new Date() }
            },
            {
                $set: { status: 'overdue' }
            }
        );

        console.log(
            `Vérification terminée : ${result.modifiedCount} emprunt(s) en retard.`
        );
    } catch (error) {
        console.error('Erreur lors de la vérification des emprunts :', error);
    }
};


export const getBorrowings = async (req, res) => {
    try {
        await updateOverdueBorrowings();

        const filter = req.user.role === 'member' ? { user: req.user.userId } : {};
        const borrowings = await Borrowing.find(filter)
            .populate('book')
            .populate('user', 'username email phone');

        res.status(200).json(borrowings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getBorrowingById = async (req, res) => {
    try {
        await updateOverdueBorrowings();

        const borrowing = await Borrowing.findById(req.params.id)
            .populate('book')
            .populate('user', 'username email phone');

        if (!borrowing) {
            return res.status(404).json({
                message: 'Borrowing not found'
            });
        }

        if (req.user.role === 'member' && borrowing.user._id.toString() !== req.user.userId) {
            return res.status(403).json({ message: 'You can only view your own borrowings' });
        }

        res.status(200).json(borrowing);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createBorrowing = async (req, res) => {
    try {
        const { book, user, dueDate, durationDays } = req.body;

        // Le formulaire envoie une date d'échéance. On garde durationDays
        // pour rester compatible avec les anciennes requêtes API.
        let dueDateValue;
        if (dueDate) {
            dueDateValue = new Date(`${dueDate}T23:59:59`);
        } else if (durationDays !== undefined) {
            const durationValue = Number(durationDays);
            dueDateValue = new Date();
            dueDateValue.setDate(dueDateValue.getDate() + durationValue);
        } else {
            dueDateValue = new Date('invalid');
        }

        if (Number.isNaN(dueDateValue.getTime()) || dueDateValue <= new Date()) {
            return res.status(400).json({
                message: 'Due date must be a valid future date'
            });
        }

        const bookFound = await Book.findById(book);

        if (!bookFound) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        const userFound = await User.findById(user);
        if (!userFound) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (userFound.role !== 'member') {
            return res.status(400).json({ message: 'A borrowing must belong to a member user' });
        }

        const updatedBook = await Book.findOneAndUpdate(
            { _id: book, availableQuantity: { $gt: 0 } },
            { $inc: { availableQuantity: -1 } },
            { new: true }
        );

        if (!updatedBook) {
            return res.status(400).json({
                message: 'No available copies of this book'
            });
        }

        let borrowing;
        try {
            borrowing = await Borrowing.create({
                book,
                user,
                dueDate: dueDateValue
            });
        } catch (error) {
            await Book.findByIdAndUpdate(book, {
                $inc: { availableQuantity: 1 }
            });
            throw error;
        }

        res.status(201).json(borrowing);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const returnBook = async (req, res) => {
    try {
        const borrowing = await Borrowing.findOneAndUpdate(
            { _id: req.params.id, status: { $ne: 'returned' } },
            { status: 'returned', returnDate: new Date() },
            { new: true }
        );

        if (!borrowing) {
            const existingBorrowing = await Borrowing.exists({ _id: req.params.id });
            return res.status(existingBorrowing ? 400 : 404).json({
                message: existingBorrowing ? 'Book already returned' : 'Borrowing not found'
            });
        }

        const book = await Book.findById(borrowing.book);

        if (!book) {
            return res.status(404).json({ message: 'Book associated with borrowing not found' });
        }

        book.availableQuantity += 1;
        await book.save();

        res.status(200).json({
            message: 'Book returned successfully',
            borrowing
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteBorrowing = async (req, res) => {
    try {
        const borrowing = await Borrowing.findByIdAndDelete(req.params.id);

        if (!borrowing) {
            return res.status(404).json({
                message: 'Borrowing not found'
            });
        }

        if (borrowing.status !== 'returned') {
            await Book.findByIdAndUpdate(borrowing.book, {
                $inc: { availableQuantity: 1 }
            });
        }

        res.status(200).json({
            message: 'Borrowing deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

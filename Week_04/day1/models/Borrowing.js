import mongoose from 'mongoose';

const borrowingSchema = new mongoose.Schema({

    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
        required: true,
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

    borrowDate: {
        type: Date,
        default: Date.now,
    },

    dueDate: {
        type: Date,
        required: true,
    },

    returnDate: {
        type: Date,
    },

    status: {
        type: String,
        enum: ['borrowed', 'returned', 'overdue'],
        default: 'borrowed',
    },

}, {
    timestamps: true,
});

export default mongoose.model('Borrowing', borrowingSchema);

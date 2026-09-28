import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true,
    },

    isbn: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [/^[0-9Xx-]{10,17}$/, 'Please provide a valid ISBN'],
    },

    publicationYear: {
        type: Number,
        min: 0,
        max: new Date().getFullYear(),
    },

    quantity: {
        type: Number,
        required: true,
        min: 0,
    },

    availableQuantity: {
        type: Number,
        required: true,
        min: 0,
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author',
        required: true,
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true,
    },

}, {
    timestamps: true,
});

export default mongoose.model('Book', bookSchema);

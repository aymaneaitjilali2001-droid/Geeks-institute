import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 2
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },

    password_hash: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        trim: true
    },

    role: {
        type: String,
        enum: ['admin', 'librarian', 'member'],
        default: 'member'
    }

}, {
    timestamps: true
});

export default mongoose.model('User', userSchema);

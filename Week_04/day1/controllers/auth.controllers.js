import UserModel from '../models/User.js';
import bcrypt from 'bcrypt';

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const jwtSecret = process.env.JWT_SECRET;

const registerUser = async (req, res) => {
    try {
        const { username, email, password, password_confirmation, phone } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Username, email and password are required' });
        }

        if (password.length < 8) {
            return res.status(400).json({ message: 'Password must contain at least 8 characters' });
        }

        if (password_confirmation !== undefined && password !== password_confirmation) {
            return res.status(400).json({ message: 'Password and password confirmation do not match' });
        }

        const user = await UserModel.findOne({ email });


        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }
        
        const password_hash = await bcrypt.hash(password, 10);
        const usersCount = await UserModel.countDocuments();
        const role = usersCount === 0 ? 'admin' : 'member';

        const newUser = await UserModel.create({
            username,
            email,
            password_hash,
            phone,
            role
        });
        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                phone: newUser.phone,
                role: newUser.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            jwtSecret,
            { expiresIn: '1h' }
        );
        res.status(200).json({
            message: 'User logged in successfully',
            user: { id: user._id, username: user.username, email: user.email, role: user.role },
            token
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};



const getUserMe = async (req, res) => {
    try {
        const user = await UserModel.findById(req.user.userId)
            .select('-password_hash');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { registerUser, loginUser, getUserMe };

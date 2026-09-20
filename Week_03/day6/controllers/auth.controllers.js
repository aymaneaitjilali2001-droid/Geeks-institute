import UserModel from '../models/users.js';
import bcrypt from 'bcrypt';

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const jwtSecret = process.env.JWT_SECRET;

const registerUser = async (req, res) => {
    try {
        const { username, email, password, password_confirmation, role } = req.body;
        
        if (password !== password_confirmation) {
            return res.status(400).json({ message: 'Password and password confirmation do not match' });
        }

        const user = await UserModel.findOne({ email });


        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }
        
        const password_hash = await bcrypt.hash(password, 10); 

        const newUser = await UserModel.create({ username, email, password_hash, role });
        res.status(201).json({ message: 'User registered successfully', user });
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

        const token = jwt.sign({ userId: user._id , email: user.email}, jwtSecret, { expiresIn: '1h' });
        res.status(200).json({ message: 'User logged in successfully' , user: user, token: token });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};



const getUserMe = async (req, res) => {
    res.json({ message: 'User me fetched successfully' });
};

export { registerUser, loginUser, getUserMe };
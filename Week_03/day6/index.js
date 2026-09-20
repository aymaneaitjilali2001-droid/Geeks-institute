import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import connectToMongoDB from './db/connect.js';
import userRoutes from './routes/users.routes.js';
import taskRoutes from './routes/tasks.routes.js';
import authRoutes from './routes/auth.routes.js';
import verifyToken from './middleware/verifyToken.js';

const app = express();
app.use(cors());
app.use(express.json());


dotenv.config();
await connectToMongoDB();


app.use('/backend-api/auth', authRoutes);

// middleware to verify token
app.use(verifyToken);
app.use('/backend-api/users', userRoutes);
app.use('/backend-api/tasks', taskRoutes);

app.listen(process.env.PORT, () => {
    console.log(`🚀 Server is running on port http://localhost:${process.env.PORT} 🚀`);
});


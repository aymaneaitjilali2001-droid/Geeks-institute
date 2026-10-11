
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';


import connectToMongoDB from './db/connect.js';

import authRoutes from './routes/auth.routes.js';
import articleRoutes from './routes/articles.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));


// Routes publiques d'authentification
app.use('/api/auth', authRoutes);

// Routes des articles
app.use('/api/articles', articleRoutes);

// Démarrer après la connexion à MongoDB
try {
  await connectToMongoDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('❌ MongoDB connection failed:', error.message);
  process.exitCode = 1;
}


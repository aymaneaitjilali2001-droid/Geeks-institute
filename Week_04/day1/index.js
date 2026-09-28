import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import connectToMongoDB from './db/connect.js';

import authRoutes from './routes/auth.routes.js';
import bookRoutes from './routes/book.routes.js';
import authorRoutes from './routes/author.routes.js';
import categoryRoutes from './routes/category.routes.js';
import borrowingRoutes from './routes/borrowing.routes.js';
import userRoutes from './routes/user.routes.js';

import verifyToken from './middleware/verifyToken.js';
import './cron.js';

const app = express();

dotenv.config();

app.use(cors());

app.use(express.json());

// Les pages publiques sont accessibles sans token.
app.use(express.static('../views/public'));
// Les autres pages sont servies par Express. L'API reste protégée ci-dessous.
app.use(express.static('../views'));
// Les navigateurs demandent automatiquement ce fichier sans jeton d'authentification.
// Il n'y a pas encore d'icône dans les vues : répondre 204 évite le 401.
app.get('/favicon.ico', (req, res) => {
    res.sendStatus(204);
});
app.get('/', (req, res) => {
    res.sendFile('login.html', { root: '../views/public' });
});
app.get('/test', (req, res) => {
    res.send('SERVER OK');
});

// ✅ Authentification publique
app.use('/backend-api/auth', authRoutes);

// 🔒 À partir d'ici, les API nécessitent un token
app.use(verifyToken);

app.use('/backend-api/books', bookRoutes);
app.use('/backend-api/authors', authorRoutes);
app.use('/backend-api/categories', categoryRoutes);
app.use('/backend-api/borrowings', borrowingRoutes);
app.use('/backend-api/users', userRoutes);

await connectToMongoDB();

app.listen(process.env.PORT, () => {
    console.log(`🚀 Server running on http://localhost:${process.env.PORT}`);
});

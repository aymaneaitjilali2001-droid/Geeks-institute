import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import { pool } from './db/pool.js';

import bookRoutes from './routes/book.routes.js';
import memberRoutes from './routes/member.routes.js';
import loanRoutes from './routes/loan.routes.js';
import reportRoutes from './routes/report.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/books', bookRoutes);
app.use('/members', memberRoutes);
app.use('/loans', loanRoutes);
app.use('/reports', reportRoutes);

// Error handler
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    error: 'Unexpected server error',
  });
});

const port = Number(process.env.PORT) || 3000;

try {
  await pool.query('SELECT 1');

  console.log('Database connected successfully');

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
} catch (error) {
  console.error('Database unavailable:', error.message);

  await pool.end();

  process.exitCode = 1;
}
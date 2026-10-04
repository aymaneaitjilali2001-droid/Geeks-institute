import express from 'express';

import {
  createLoan,
  returnLoan,
} from '../controllers/loan.controller.js';

const router = express.Router();

router.post('/', createLoan);

router.patch('/:id/return', returnLoan);

export default router;
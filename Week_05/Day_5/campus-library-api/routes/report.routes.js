import express from 'express';

import {
  getBooksReportController,
  getOverdueReportController,
} from '../controllers/report.controller.js';

const router = express.Router();

router.get('/books', getBooksReportController);
router.get('/overdue', getOverdueReportController);

export default router;
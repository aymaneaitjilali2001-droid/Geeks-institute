import express from 'express';

import {
  getBooksReportController,
  getOverdueReportController,
} from '../controllers/report.controller.js';

const router = express.Router();

router.get('/reports/books', getBooksReportController);

router.get('/reports/overdue', getOverdueReportController);

export default router;
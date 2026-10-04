import {
  getBooksReport,
  getOverdueReport,
} from '../models/report.model.js';

export async function getBooksReportController(req, res, next) {
  try {
    const report = await getBooksReport();

    res.json(report);
  } catch (error) {
    next(error);
  }
}

export async function getOverdueReportController(req, res, next) {
  try {
    const report = await getOverdueReport();

    res.json(report);
  } catch (error) {
    next(error);
  }
}
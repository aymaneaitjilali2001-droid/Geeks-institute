import express from 'express';

import {
  createMember,
  getMemberLoans,
} from '../controllers/member.controller.js';

const router = express.Router();

router.post('/', createMember);

router.get('/:id/loans', getMemberLoans);

export default router;
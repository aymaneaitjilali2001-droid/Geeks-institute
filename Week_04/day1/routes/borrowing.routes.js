import { Router } from 'express';

import {
    getBorrowings,
    getBorrowingById,
    createBorrowing,
    returnBook,
    deleteBorrowing
} from '../controllers/borrowings.controllers.js';
import authorizeRoles from '../middleware/authorizeRoles.js';

const router = Router();

router.get('/', authorizeRoles('admin', 'librarian', 'member'), getBorrowings);

router.get('/:id', authorizeRoles('admin', 'librarian', 'member'), getBorrowingById);

router.post('/', authorizeRoles('admin', 'librarian'), createBorrowing);

router.put('/:id/return', authorizeRoles('admin', 'librarian'), returnBook);

router.delete('/:id', authorizeRoles('admin', 'librarian'), deleteBorrowing);

export default router;

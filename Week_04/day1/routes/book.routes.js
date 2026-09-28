import { Router } from 'express';

import {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} from '../controllers/books.controllers.js';
import authorizeRoles from '../middleware/authorizeRoles.js';

const router = Router();

router.get('/', getBooks);

router.get('/:id', getBookById);

router.post('/', authorizeRoles('admin', 'librarian'), createBook);

router.put('/:id', authorizeRoles('admin', 'librarian'), updateBook);

router.delete('/:id', authorizeRoles('admin', 'librarian'), deleteBook);

export default router;

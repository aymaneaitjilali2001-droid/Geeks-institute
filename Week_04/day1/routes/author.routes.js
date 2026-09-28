import { Router } from 'express';

import {
    getAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
} from '../controllers/authors.controllers.js';
import authorizeRoles from '../middleware/authorizeRoles.js';

const router = Router();

router.get('/', getAuthors);

router.get('/:id', getAuthorById);

router.post('/', authorizeRoles('admin', 'librarian'), createAuthor);

router.put('/:id', authorizeRoles('admin', 'librarian'), updateAuthor);

router.delete('/:id', authorizeRoles('admin', 'librarian'), deleteAuthor);

export default router;

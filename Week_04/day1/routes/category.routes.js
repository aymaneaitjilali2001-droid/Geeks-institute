import { Router } from 'express';

import {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} from '../controllers/categories.controllers.js';
import authorizeRoles from '../middleware/authorizeRoles.js';

const router = Router();

router.get('/', getCategories);

router.get('/:id', getCategoryById);

router.post('/', authorizeRoles('admin', 'librarian'), createCategory);

router.put('/:id', authorizeRoles('admin', 'librarian'), updateCategory);

router.delete('/:id', authorizeRoles('admin', 'librarian'), deleteCategory);

export default router;

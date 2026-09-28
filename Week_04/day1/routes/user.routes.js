import { Router } from 'express';
import { getUsers, updateUserRole } from '../controllers/users.controllers.js';
import authorizeRoles from '../middleware/authorizeRoles.js';

const router = Router();

router.get('/', authorizeRoles('admin', 'librarian'), getUsers);
router.put('/:id/role', authorizeRoles('admin'), updateUserRole);

export default router;

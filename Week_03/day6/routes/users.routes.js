import { Router } from 'express';
import { getAllUsers,  updateUser, deleteUser, getUserById } from '../controllers/users.controllers.js';

const router = Router();

router.get('/', getAllUsers);

router.put('/:id', updateUser);

router.delete('/:id', deleteUser);

router.get('/:id', getUserById);


export default router;
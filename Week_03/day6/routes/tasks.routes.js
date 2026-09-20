import { Router } from 'express';
import { getAllTasks, createTask, updateTask, deleteTask, getTaskById } from '../controllers/tasks.controllers.js';
const router = Router();

router.get('/', getAllTasks);

router.post('/', createTask);

router.put('/:id', updateTask);

router.delete('/:id', deleteTask);

router.get('/:id', getTaskById);

export default router;
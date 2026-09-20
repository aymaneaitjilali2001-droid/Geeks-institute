import { Router } from 'express';
import { registerUser, loginUser, getUserMe } from '../controllers/auth.controllers.js';
const router = Router();

router.post('/register', registerUser);

router.post('/login', loginUser);


router.get('/me', getUserMe);

export default router;
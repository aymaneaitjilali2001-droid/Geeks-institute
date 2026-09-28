import { Router } from 'express';
import { registerUser, loginUser, getUserMe } from '../controllers/auth.controllers.js';
import verifyToken from '../middleware/verifyToken.js';
const router = Router();

router.post('/register', registerUser);

router.post('/login', loginUser);


router.get('/me', verifyToken, getUserMe);

export default router;

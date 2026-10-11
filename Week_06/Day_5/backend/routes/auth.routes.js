import { Router } from 'express';
import {  login, me, logout } from '../controllers/auth.controllers.js';
import verifyToken from '../middleware/verifyToken.js';
const router = Router();

router.post('/logout',verifyToken ,logout);

router.post('/login', login);


router.get('/me', me);

export default router;

import { Router } from 'express';
import { deleteArticle, updateArticle, createArticle, getArticleById, getArticles } from '../controllers/articles.controllers.js';
import verifyToken from '../middleware/verifyToken.js';
import authorizeRoles from '../middleware/authorizeRoles.js';

const router = Router();
router.post('',verifyToken,authorizeRoles("admin"),createArticle);
router.put('/:id', verifyToken,authorizeRoles("admin"),updateArticle);
router.delete('/:id', verifyToken,authorizeRoles("admin"),deleteArticle);
router.get('', getArticles);
router.get('/:id', verifyToken,authorizeRoles("admin","User"),getArticleById);


export default router;
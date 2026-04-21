import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { optimizeResume } from '../controllers/aiController.js';

const router = express.Router();
router.post('/optimize', authMiddleware, optimizeResume);

export default router;

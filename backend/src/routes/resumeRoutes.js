import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getMyResume, saveMyResume } from '../controllers/resumeController.js';

const router = express.Router();
router.get('/me', authMiddleware, getMyResume);
router.post('/me', authMiddleware, saveMyResume);

export default router;

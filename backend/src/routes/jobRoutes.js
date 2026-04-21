import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { createJob, getJobs, updateJob } from '../controllers/jobController.js';

const router = express.Router();
router.get('/', authMiddleware, getJobs);
router.post('/', authMiddleware, createJob);
router.put('/:id', authMiddleware, updateJob);

export default router;

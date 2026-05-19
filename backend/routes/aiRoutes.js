import express from 'express';
import {
  generateMatchScore,
  getAIAnalysis,
} from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/match-score', protect, generateMatchScore);
router.get('/analysis/:applicationId', protect, getAIAnalysis);

export default router;

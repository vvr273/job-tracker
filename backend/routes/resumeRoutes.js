import express from 'express';
import {
  uploadResume,
  getResumes,
  deleteResume,
} from '../controllers/resumeController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../config/cloudinary.js';

const router = express.Router();

router.route('/')
  .get(protect, getResumes);

router.post('/upload', protect, upload.single('resume'), uploadResume);

router.route('/:id')
  .delete(protect, deleteResume);

export default router;

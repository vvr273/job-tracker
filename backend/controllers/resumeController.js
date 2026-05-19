import Resume from '../models/Resume.js';
import { cloudinary } from '../config/cloudinary.js';

// @desc    Upload a resume
// @route   POST /api/resumes/upload
// @access  Private
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Usually we would extract text here using a library like pdf-parse,
    // but for simplicity/sandbox limitations, we'll store a placeholder
    // or just the URL. A robust implementation would parse the PDF text.
    
    const resume = new Resume({
      user: req.user._id,
      resumeName: req.file.originalname,
      fileUrl: req.file.path,
      filePublicId: req.file.filename,
      extractedText: "Text extraction not implemented in this demo. For a full implementation, you would use pdf-parse or similar.",
    });

    const createdResume = await resume.save();
    res.status(201).json(createdResume);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get all resumes for a user
// @route   GET /api/resumes
// @access  Private
export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Delete a resume
// @route   DELETE /api/resumes/:id
// @access  Private
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (resume) {
      if (resume.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to delete this resume' });
      }

      // Delete from Cloudinary
      if (resume.filePublicId) {
        await cloudinary.uploader.destroy(resume.filePublicId, { resource_type: 'raw' });
      }

      await resume.deleteOne();
      res.json({ message: 'Resume removed' });
    } else {
      res.status(404).json({ message: 'Resume not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

import Application from '../models/Application.js';

// @desc    Get all applications for a user
// @route   GET /api/applications
// @access  Private
export const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id }).sort({ appliedDate: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
export const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('resumeUsed');
    
    if (application) {
      if (application.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to view this application' });
      }
      res.json(application);
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create an application
// @route   POST /api/applications
// @access  Private
export const createApplication = async (req, res) => {
  try {
    const {
      companyName,
      jobTitle,
      appliedDate,
      status,
      jobDescription,
      location,
      jobType,
      salaryRange,
      source,
      deadline,
      followUpDate,
      resumeUsed,
      notes,
    } = req.body;

    const application = new Application({
      user: req.user._id,
      companyName,
      jobTitle,
      appliedDate,
      status,
      jobDescription,
      location,
      jobType,
      salaryRange,
      source,
      deadline,
      followUpDate,
      resumeUsed,
      notes,
    });

    const createdApplication = await application.save();
    res.status(201).json(createdApplication);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update an application
// @route   PUT /api/applications/:id
// @access  Private
export const updateApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (application) {
      if (application.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this application' });
      }

      application.companyName = req.body.companyName || application.companyName;
      application.jobTitle = req.body.jobTitle || application.jobTitle;
      application.appliedDate = req.body.appliedDate || application.appliedDate;
      application.status = req.body.status || application.status;
      application.jobDescription = req.body.jobDescription !== undefined ? req.body.jobDescription : application.jobDescription;
      application.location = req.body.location !== undefined ? req.body.location : application.location;
      application.jobType = req.body.jobType !== undefined ? req.body.jobType : application.jobType;
      application.salaryRange = req.body.salaryRange !== undefined ? req.body.salaryRange : application.salaryRange;
      application.source = req.body.source !== undefined ? req.body.source : application.source;
      application.deadline = req.body.deadline !== undefined ? req.body.deadline : application.deadline;
      application.followUpDate = req.body.followUpDate !== undefined ? req.body.followUpDate : application.followUpDate;
      application.resumeUsed = req.body.resumeUsed !== undefined ? req.body.resumeUsed : application.resumeUsed;
      application.notes = req.body.notes !== undefined ? req.body.notes : application.notes;

      const updatedApplication = await application.save();
      res.json(updatedApplication);
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Delete an application
// @route   DELETE /api/applications/:id
// @access  Private
export const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (application) {
      if (application.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to delete this application' });
      }
      
      await application.deleteOne();
      res.json({ message: 'Application removed' });
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update application status (for Kanban)
// @route   PATCH /api/applications/:id/status
// @access  Private
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id);

    if (application) {
      if (application.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this application' });
      }

      application.status = status;
      const updatedApplication = await application.save();
      res.json(updatedApplication);
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

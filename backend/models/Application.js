import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    companyName: {
      type: String,
      required: true,
    },
    jobTitle: {
      type: String,
      required: true,
    },
    appliedDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ['Saved', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    jobDescription: {
      type: String,
    },
    location: {
      type: String,
    },
    jobType: {
      type: String,
      enum: ['Remote', 'Hybrid', 'On-site', ''],
      default: '',
    },
    salaryRange: {
      type: String,
    },
    source: {
      type: String,
      enum: ['LinkedIn', 'Naukri', 'Indeed', 'Referral', 'Company Website', 'Other', ''],
      default: '',
    },
    deadline: {
      type: Date,
    },
    followUpDate: {
      type: Date,
    },
    resumeUsed: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
    },
    notes: {
      type: String,
    },
    aiMatchScore: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

const Application = mongoose.model('Application', applicationSchema);

export default Application;

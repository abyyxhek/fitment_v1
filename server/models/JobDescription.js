import mongoose from 'mongoose';

const jobDescriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      trim: true,
      default: 'Untitled Role',
    },
    company: {
      type: String,
      trim: true,
      default: '',
    },
    rawText: {
      type: String,
      required: true,
    },
    extractedRequirements: {
      type: [String],
      default: [],
    },
    extractedSkills: {
      type: [String],
      default: [],
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const JobDescription = mongoose.model('JobDescription', jobDescriptionSchema);
export default JobDescription;

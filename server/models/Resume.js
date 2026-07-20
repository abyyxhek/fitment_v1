import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    fileName: {
      type: String,
      required: true,
      trim: true,
    },
    // Stored relative/absolute path of the original upload.
    filePath: {
      type: String,
      default: null,
    },
    fileType: {
      type: String,
      enum: ['pdf', 'docx'],
      required: true,
    },
    // Full text extracted from the document (needed for matching & display).
    extractedText: {
      type: String,
      default: '',
    },
    parsedSkills: {
      type: [String],
      default: [],
    },
    parsedExperience: {
      type: [String],
      default: [],
    },
    // Raw character count — handy for ATS/length heuristics.
    textLength: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: { createdAt: 'uploadedAt', updatedAt: false } }
);

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;

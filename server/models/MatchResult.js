import mongoose from 'mongoose';

const matchResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    resumeId: {
      type: String,
      required: true,
    },
    jobDescriptionId: {
      type: String,
      required: true,
    },
    // Snapshot of the resume / JD titles so the history view is useful
    // even after the source documents are deleted.
    resumeName: { type: String, default: '' },
    jobTitle: { type: String, default: '' },
    jobCompany: { type: String, default: '' },

    // 0–100 overall match score.
    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    // Optional breakdown of how the score was derived.
    scoreBreakdown: {
      skills: { type: Number, default: null },
      experience: { type: Number, default: null },
      education: { type: Number, default: null },
      keywords: { type: Number, default: null },
    },

    // Skills present in the JD but missing from the resume.
    missingSkills: {
      type: [String],
      default: [],
    },

    // Matched / present skills (nice for visualization).
    matchedSkills: {
      type: [String],
      default: [],
    },

    // Concrete, actionable bullet-point improvements.
    suggestions: {
      type: [
        {
          area: { type: String, default: '' },
          text: { type: String, required: true },
        },
      ],
      default: [],
    },

    // ATS (Applicant Tracking System) compatibility issues.
    atsIssues: {
      type: [
        {
          severity: {
            type: String,
            enum: ['high', 'medium', 'low'],
            default: 'medium',
          },
          issue: { type: String, required: true },
          fix: { type: String, default: '' },
        },
      ],
      default: [],
    },

    // Free-form summary from the model.
    summary: { type: String, default: '' },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const MatchResult = mongoose.model('MatchResult', matchResultSchema);
export default MatchResult;

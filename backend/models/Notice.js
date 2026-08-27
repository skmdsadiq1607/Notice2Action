import mongoose from 'mongoose';

const DeadlineSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    description: { type: String, required: true }
  },
  { _id: false }
);

const NoticeSchema = new mongoose.Schema(
  {
    rawText: {
      type: String,
      required: true,
      trim: true
    },
    summary: {
      type: String,
      required: true
    },
    deadlines: [DeadlineSchema],
    eligibility: [{ type: String }],
    checklist: [{ type: String }],
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Fallback gracefully if model is already compiled in dev watch mode
const Notice = mongoose.models.Notice || mongoose.model('Notice', NoticeSchema);

export default Notice;

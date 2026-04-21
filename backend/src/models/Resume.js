import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: { type: String, default: 'My Resume' },
    personal: {
      fullName: String,
      role: String,
      email: String,
      phone: String,
      location: String,
      summary: String
    },
    skills: [String],
    experience: [
      {
        company: String,
        role: String,
        period: String,
        highlights: [String]
      }
    ],
    projects: [
      {
        name: String,
        stack: String,
        description: String,
        impact: String,
        link: String
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model('Resume', resumeSchema);

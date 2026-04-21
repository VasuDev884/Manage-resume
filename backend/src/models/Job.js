import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    company: String,
    role: String,
    status: {
      type: String,
      enum: ['wishlist', 'applied', 'interview', 'offer', 'rejected'],
      default: 'wishlist'
    },
    location: String,
    link: String,
    note: String
  },
  { timestamps: true }
);

export default mongoose.model('Job', jobSchema);

import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    summary: String,
    published: { type: Boolean, default: false },
    publishedAt: Date,
  },
  { timestamps: true },
);
export default mongoose.model('Blog', schema);

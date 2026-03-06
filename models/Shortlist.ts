import mongoose, { Schema, Document } from 'mongoose';

export interface IShortlist extends Document {
  email: string;
  collegeIds: mongoose.Types.ObjectId[];
  createdAt: Date;
}

const ShortlistSchema: Schema = new Schema({
  email: { type: String, required: true },
  collegeIds: [{ type: Schema.Types.ObjectId, ref: 'College' }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Shortlist || mongoose.model<IShortlist>('Shortlist', ShortlistSchema);

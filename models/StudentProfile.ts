import mongoose, { Schema, Document } from 'mongoose';

export interface IStudentProfile extends Document {
  name: string;
  email: string;
  phone: string;
  jeeRank?: number;
  percentage12th?: number;
  preferredBranch?: string;
  preferredState?: string;
  budget?: string;
  category?: string;
  createdAt: Date;
}

const StudentProfileSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  jeeRank: { type: Number },
  percentage12th: { type: Number },
  preferredBranch: { type: String },
  preferredState: { type: String },
  budget: { type: String },
  category: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.StudentProfile || mongoose.model<IStudentProfile>('StudentProfile', StudentProfileSchema);

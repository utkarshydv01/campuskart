import mongoose, { Schema, Document } from 'mongoose';

export interface ILead extends Document {
    collegeId: mongoose.Types.ObjectId;
    studentName: string;
    email: string;
    phone: string;
    courseInterested: string;
    createdAt: Date;
}

const LeadSchema: Schema = new Schema({
    collegeId: { type: Schema.Types.ObjectId, ref: 'College', required: true },
    studentName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    courseInterested: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface ICollege extends Document {
    name: string;
    slug: string;
    location: { city: string; state: string };
    establishedYear?: number;
    type: 'Private' | 'Government' | 'Autonomous' | string;
    coverImage: string;
    logo: string;
    about: string;
    ranking?: number | string;
    course: string;
    fees: string;
    duration: string;
    modeOfExamination: string;
    cutoffCriteria: string;
    lastDateToApply: string;
    averagePackage?: string;
    url: string;
    createdAt: Date;
}

const CollegeSchema: Schema = new Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    location: {
        city: { type: String, required: true },
        state: { type: String, required: true }
    },
    establishedYear: { type: Number },
    type: { type: String, required: true, default: 'Private' },
    coverImage: { type: String, default: '' },
    logo: { type: String, default: '' },
    about: { type: String, default: '' },
    ranking: { type: Schema.Types.Mixed },
    course: { type: String, default: '' },
    fees: { type: String, default: '' },
    duration: { type: String, default: '' },
    modeOfExamination: { type: String, default: '' },
    cutoffCriteria: { type: String, default: '' },
    lastDateToApply: { type: String, default: '' },
    averagePackage: { type: String, default: '' },
    url: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.College || mongoose.model<ICollege>('College', CollegeSchema);

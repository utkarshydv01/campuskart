import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
    collegeId: mongoose.Types.ObjectId;
    name: string;
    level: string;
    fees: number;
    duration: string;
    cutoffs: { year: number; rank: number }[];
}

const CourseSchema: Schema = new Schema({
    collegeId: { type: Schema.Types.ObjectId, ref: 'College', required: true },
    name: { type: String, required: true },
    level: { type: String, required: true },
    fees: { type: Number, required: true },
    duration: { type: String, required: true },
    cutoffs: [{
        year: { type: Number },
        rank: { type: Number }
    }]
});

export default mongoose.models.Course || mongoose.model<ICourse>('Course', CourseSchema);

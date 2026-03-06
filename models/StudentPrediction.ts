import mongoose, { Schema, Document } from 'mongoose';

export interface IStudentPrediction extends Document {
    name: string;
    email: string;
    phone?: string;
    rank: number;
    category: string;
    branch?: string;
    state?: string;
    homeState?: string;
    gender?: string;
    predicted_colleges: {
        college_name: string;
        branch: string;
        closing_rank: number;
        nirf_rank?: number;
        fees?: string;
        average_package?: string;
    }[];
    createdAt: Date;
}

const StudentPredictionSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    rank: { type: Number, required: true },
    category: { type: String, required: true },
    branch: { type: String },
    state: { type: String },
    homeState: { type: String },
    gender: { type: String },
    predicted_colleges: [{
        college_name: String,
        branch: String,
        closing_rank: Number,
        nirf_rank: Number,
        fees: String,
        average_package: String,
    }],
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.StudentPrediction || mongoose.model<IStudentPrediction>('StudentPrediction', StudentPredictionSchema);

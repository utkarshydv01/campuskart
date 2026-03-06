import mongoose, { Schema, Document } from 'mongoose';

export interface IJosaaCutoff extends Document {
    college_name: string;
    short_name: string;
    branch: string;
    category: string;
    opening_rank: number;
    closing_rank: number;
    year: number;
    round: number;
    state: string;
    nirf_rank?: number;
    average_package?: string;
    fees?: string;
    placement_percentage?: number;
    createdAt: Date;
}

const JosaaCutoffSchema: Schema = new Schema({
    college_name: { type: String, required: true },
    short_name: { type: String, required: true },
    branch: { type: String, required: true },
    category: { type: String, required: true, enum: ['General', 'OBC', 'SC', 'ST', 'EWS'] },
    opening_rank: { type: Number, required: true },
    closing_rank: { type: Number, required: true },
    year: { type: Number, default: 2024 },
    round: { type: Number, default: 6 },
    state: { type: String, required: true },
    nirf_rank: { type: Number },
    average_package: { type: String },
    fees: { type: String },
    placement_percentage: { type: Number },
    createdAt: { type: Date, default: Date.now },
});

// Performance indexes for fast queries
JosaaCutoffSchema.index({ category: 1, branch: 1, closing_rank: 1 });
JosaaCutoffSchema.index({ closing_rank: 1 });
JosaaCutoffSchema.index({ state: 1 });

export default mongoose.models.JosaaCutoff || mongoose.model<IJosaaCutoff>('JosaaCutoff', JosaaCutoffSchema);

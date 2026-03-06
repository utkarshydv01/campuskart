import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
    collegeId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    rating: number;
    comment: string;
    pros: string[];
    cons: string[];
    createdAt: Date;
}

const ReviewSchema: Schema = new Schema({
    collegeId: { type: Schema.Types.ObjectId, ref: 'College', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String },
    pros: [{ type: String }],
    cons: [{ type: String }],
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);

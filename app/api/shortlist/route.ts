import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Shortlist from '@/models/Shortlist';

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/college-discovery";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
};

export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();

    const { email, collegeIds } = data;

    if (!email || !collegeIds || !Array.isArray(collegeIds)) {
        return NextResponse.json({ success: false, error: 'Email and an array of collegeIds are required' }, { status: 400 });
    }

    // Convert string IDs to ObjectIds
    const objectIds = collegeIds.map(id => new mongoose.Types.ObjectId(id));

    // Upsert the shortlist for this email
    const shortlist = await Shortlist.findOneAndUpdate(
        { email },
        { email, collegeIds: objectIds },
        { new: true, upsert: true }
    );

    return NextResponse.json({ 
        success: true, 
        message: 'Shortlist saved successfully',
        shortlist 
    });

  } catch (error: any) {
    console.error('Error in shortlist route:', error);
    return NextResponse.json({ success: false, error: error.message || 'Server error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import StudentProfile from '@/models/StudentProfile';
import College from '@/models/College';

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/college-discovery";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
};

export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();

    // 1. Save Student Profile
    const profile = await StudentProfile.create(data);

    // 2. Generate Recommendations based on preferences
    const query: any = {};
    
    if (data.preferredState) {
        query['location.state'] = { $regex: new RegExp(data.preferredState, 'i') };
    }
    
    if (data.preferredBranch) {
        query['course'] = { $regex: new RegExp(data.preferredBranch, 'i') };
    }

    let recommendations = await College.find(query).limit(3);
    
    // If strict match doesn't yield 3 colleges, loosen matching to fill the remaining slots
    if (recommendations.length < 3) {
      const existingIds = recommendations.map((c: any) => c._id);
      
      const fallback = await College.find({
          _id: { $nin: existingIds }
      }).limit(3 - recommendations.length);
      
      recommendations = [...recommendations, ...fallback];
    }

    return NextResponse.json({ 
        success: true, 
        message: 'Profile saved successfully',
        profileId: profile._id,
        recommendations 
    });

  } catch (error: any) {
    console.error('Error in student-profile route:', error);
    return NextResponse.json({ success: false, error: error.message || 'Server error' }, { status: 500 });
  }
}

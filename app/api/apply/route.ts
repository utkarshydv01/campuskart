import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Application from '@/models/Application';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import fs from 'fs';

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/college-discovery";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
};

export async function POST(req: Request) {
  try {
    await connectDB();
    const formData = await req.formData();
    
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const collegeId = formData.get('collegeId') as string;
    const course = formData.get('course') as string;
    const file = formData.get('document') as File;

    if (!name || !email || !phone || !collegeId || !course || !file) {
      return NextResponse.json({ success: false, error: 'All fields including document are required' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create a unique filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const filename = `${uniqueSuffix}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    const filePath = join(uploadDir, filename);
    await writeFile(filePath, buffer);

    const documentUrl = `/uploads/${filename}`;

    const application = await Application.create({
      name,
      email,
      phone,
      collegeId: new mongoose.Types.ObjectId(collegeId),
      course,
      documentUrl
    });

    return NextResponse.json({ 
        success: true, 
        message: 'Application submitted successfully',
        applicationId: application._id 
    });

  } catch (error: any) {
    console.error('Error in apply route:', error);
    return NextResponse.json({ success: false, error: error.message || 'Server error' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        if (!body.collegeId || !body.studentName || !body.email || !body.phone || !body.courseInterested) {
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }

        await connectDB();
        const lead = await Lead.create(body);

        return NextResponse.json({ message: "Lead submitted successfully", lead }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

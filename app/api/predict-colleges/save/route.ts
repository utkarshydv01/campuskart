import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import StudentPrediction from "@/models/StudentPrediction";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, phone, rank, category, branch, state, homeState, gender, predicted_colleges } = body;

        if (!name || !email || !rank || !category) {
            return NextResponse.json({ error: "Name, email, rank, and category are required" }, { status: 400 });
        }

        await connectDB();

        const prediction = await StudentPrediction.create({
            name,
            email,
            phone,
            rank: parseInt(rank, 10),
            category,
            branch,
            state,
            homeState,
            gender,
            predicted_colleges: predicted_colleges || [],
        });

        return NextResponse.json({
            success: true,
            message: "Prediction saved successfully",
            id: prediction._id,
        }, { status: 201 });
    } catch (error: any) {
        console.error("Save prediction error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

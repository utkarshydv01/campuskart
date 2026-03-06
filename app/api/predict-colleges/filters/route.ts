import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import JosaaCutoff from "@/models/JosaaCutoff";

export async function GET() {
    try {
        await connectDB();

        const [branches, states, categories] = await Promise.all([
            JosaaCutoff.distinct("branch"),
            JosaaCutoff.distinct("state"),
            JosaaCutoff.distinct("category"),
        ]);

        return NextResponse.json({
            branches: branches.sort(),
            states: states.sort(),
            categories: categories.sort(),
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

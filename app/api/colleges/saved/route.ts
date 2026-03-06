import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import College from "@/models/College";

export async function POST(req: NextRequest) {
    try {
        const { ids } = await req.json();

        if (!ids || !Array.isArray(ids)) {
            return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
        }

        await connectDB();
        const rawColleges = await College.find({ _id: { $in: ids } }).lean();

        const colleges = rawColleges.map((college: any) => ({
            ...college,
            Name: college.name,
            Location: typeof college.location === 'object' ? `${college.location.city}, ${college.location.state}` : college.location,
            Course: college.course || "Various",
            Fees: college.fees || "N/A",
            Duration: college.duration || "N/A",
            URL: college.url || "",
            Mode_of_Examination: college.modeOfExamination || "N/A",
            Cutoff_Criteria: college.cutoffCriteria || "N/A",
            Last_Date_to_Apply: college.lastDateToApply || "N/A",
            logo_url: college.logo || "",
            campus_image: college.coverImage || "",
            nirf_rank: college.ranking || "N/A",
        }));

        return NextResponse.json({ colleges });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

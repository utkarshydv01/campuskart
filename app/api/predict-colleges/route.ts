import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import JosaaCutoff from "@/models/JosaaCutoff";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { rank, category, branch, state, homeState, gender } = body;

        if (!rank || !category) {
            return NextResponse.json({ error: "Rank and category are required" }, { status: 400 });
        }

        await connectDB();

        const userRank = parseInt(rank, 10);

        // Build the MongoDB query
        const query: Record<string, unknown> = {
            closing_rank: { $gte: userRank },
            category: category,
        };

        // Optional branch filter
        if (branch && branch !== "All") {
            query.branch = { $regex: branch, $options: "i" };
        }

        // Optional state filter
        if (state && state !== "All") {
            query.state = state;
        }

        // Fetch matching cutoffs
        const results = await JosaaCutoff.find(query)
            .sort({ nirf_rank: 1, placement_percentage: -1, closing_rank: 1 })
            .limit(50)
            .lean();

        // Deduplicate by college+branch (keep the best round)
        const seen = new Set<string>();
        const deduplicated = results.filter((r: any) => {
            const key = `${r.college_name}|${r.branch}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });

        // Sort by: 1) NIRF Rank, 2) Placement %, 3) Closing rank proximity
        const sorted = deduplicated.sort((a: any, b: any) => {
            // NIRF rank (lower is better)
            const nirfDiff = (a.nirf_rank || 999) - (b.nirf_rank || 999);
            if (nirfDiff !== 0) return nirfDiff;

            // Placement percentage (higher is better)
            const placeDiff = (b.placement_percentage || 0) - (a.placement_percentage || 0);
            if (placeDiff !== 0) return placeDiff;

            // Closing rank distance from user rank (closer is better)
            return Math.abs(a.closing_rank - userRank) - Math.abs(b.closing_rank - userRank);
        });

        const top20 = sorted.slice(0, 20);

        return NextResponse.json({
            success: true,
            count: top20.length,
            totalMatches: deduplicated.length,
            colleges: top20,
            query: { rank: userRank, category, branch, state },
        });
    } catch (error: any) {
        console.error("Prediction error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

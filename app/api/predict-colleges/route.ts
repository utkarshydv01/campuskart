import { NextRequest, NextResponse } from "next/server";
import cutoffsData from "@/data/josaa_cutoffs.json";

interface CutoffEntry {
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
}

const allCutoffs = cutoffsData as CutoffEntry[];

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { rank, category, branch, state } = body;

        if (!rank || !category) {
            return NextResponse.json({ error: "Rank and category are required" }, { status: 400 });
        }

        const userRank = parseInt(rank, 10);

        // Filter cutoffs from JSON data
        let results = allCutoffs.filter((entry) => {
            // Must match category
            if (entry.category !== category) return false;

            // User rank must be within the closing rank
            if (entry.closing_rank < userRank) return false;

            // Optional branch filter
            if (branch && branch !== "All") {
                if (!entry.branch.toLowerCase().includes(branch.toLowerCase())) return false;
            }

            // Optional state filter
            if (state && state !== "All") {
                if (entry.state !== state) return false;
            }

            return true;
        });

        // Deduplicate by college+branch (keep best entry)
        const seen = new Set<string>();
        const deduplicated = results.filter((r) => {
            const key = `${r.college_name}|${r.branch}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });

        // Sort by: 1) NIRF Rank (asc), 2) Placement % (desc), 3) Closing rank proximity
        const sorted = deduplicated.sort((a, b) => {
            const nirfDiff = (a.nirf_rank || 999) - (b.nirf_rank || 999);
            if (nirfDiff !== 0) return nirfDiff;

            const placeDiff = (b.placement_percentage || 0) - (a.placement_percentage || 0);
            if (placeDiff !== 0) return placeDiff;

            return Math.abs(a.closing_rank - userRank) - Math.abs(b.closing_rank - userRank);
        });

        const top20 = sorted.slice(0, 20);

        return NextResponse.json({
            success: true,
            count: top20.length,
            totalMatches: deduplicated.length,
            colleges: top20.map((c, i) => ({
                _id: `cutoff-${i}`,
                ...c,
            })),
            query: { rank: userRank, category, branch, state },
        });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        console.error("Prediction error:", message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

import { NextResponse } from "next/server";
import cutoffsData from "@/data/josaa_cutoffs.json";

interface CutoffEntry {
    branch: string;
    state: string;
    category: string;
}

const allCutoffs = cutoffsData as CutoffEntry[];

export async function GET() {
    try {
        // Extract unique values from the JSON data
        const branchSet = new Set<string>();
        const stateSet = new Set<string>();
        const categorySet = new Set<string>();

        for (const entry of allCutoffs) {
            branchSet.add(entry.branch);
            stateSet.add(entry.state);
            categorySet.add(entry.category);
        }

        return NextResponse.json({
            branches: Array.from(branchSet).sort(),
            states: Array.from(stateSet).sort(),
            categories: Array.from(categorySet).sort(),
        });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

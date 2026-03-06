import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import JosaaCutoff from "@/models/JosaaCutoff";

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any)?.role !== "admin") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const fileContents = await file.text();
        let records: any[];

        // Support both JSON and CSV
        if (file.name.endsWith(".json")) {
            records = JSON.parse(fileContents);
        } else {
            // Simple CSV parser
            const lines = fileContents.split("\n").filter(Boolean);
            const headers = lines[0].split(",").map((h: string) => h.trim());
            records = lines.slice(1).map((line: string) => {
                const values = line.split(",").map((v: string) => v.trim());
                const obj: Record<string, string> = {};
                headers.forEach((h: string, i: number) => {
                    obj[h] = values[i] || "";
                });
                return obj;
            });
        }

        await connectDB();

        // Map records to schema
        const cutoffs = records.map((r: any) => ({
            college_name: r.college_name || r.College_Name || "",
            short_name: r.short_name || r.Short_Name || "",
            branch: r.branch || r.Branch || "",
            category: r.category || r.Category || "General",
            opening_rank: parseInt(r.opening_rank || r.Opening_Rank || "0", 10),
            closing_rank: parseInt(r.closing_rank || r.Closing_Rank || "0", 10),
            year: parseInt(r.year || r.Year || "2024", 10),
            round: parseInt(r.round || r.Round || "6", 10),
            state: r.state || r.State || "",
            nirf_rank: r.nirf_rank ? parseInt(r.nirf_rank, 10) : undefined,
            average_package: r.average_package || "",
            fees: r.fees || "",
            placement_percentage: r.placement_percentage ? parseInt(r.placement_percentage, 10) : undefined,
        }));

        // Clear old data and insert new
        await JosaaCutoff.deleteMany({});
        const result = await JosaaCutoff.insertMany(cutoffs, { ordered: false });

        return NextResponse.json({
            success: true,
            message: `Imported ${result.length} cutoff entries`,
            count: result.length,
        }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import College from "@/models/College";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { parse } from "csv-parse/sync";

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
        const records = parse(fileContents, {
            columns: true,
            skip_empty_lines: true,
            trim: true,
        });

        await connectDB();

        const collegesToInsert = records.map((record: any) => {
            return {
                name: record.name,
                slug: record.slug || record.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                location: {
                    city: record.city || "",
                    state: record.state || "",
                },
                establishedYear: record.establishedYear ? parseInt(record.establishedYear) : undefined,
                type: record.type || "Private",
                coverImage: record.coverImage || "",
                logo: record.logo || "",
                about: record.about || "",
                ranking: record.ranking ? parseInt(record.ranking) : undefined,
            };
        });

        const result = await College.insertMany(collegesToInsert, { ordered: false });

        return NextResponse.json({
            message: "Import successful",
            count: result.length,
            success: true
        }, { status: 201 });
    } catch (error: any) {
        if (error.code === 11000) {
            return NextResponse.json({
                message: "Import partially successful. Skipped duplicate slugs/names.",
                success: true
            }, { status: 201 });
        }
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

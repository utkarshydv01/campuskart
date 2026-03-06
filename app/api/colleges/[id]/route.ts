import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import College from "@/models/College";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await connectDB();
        const college = await College.findById(id);
        if (!college) {
            return NextResponse.json({ error: "College not found" }, { status: 404 });
        }
        return NextResponse.json({ college });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any)?.role !== "admin") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const body = await req.json();

        if (body.name && !body.slug) {
            body.slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        }

        const college = await College.findByIdAndUpdate(id, body, { new: true, runValidators: true });
        if (!college) {
            return NextResponse.json({ error: "College not found" }, { status: 404 });
        }
        return NextResponse.json({ college });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any)?.role !== "admin") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const college = await College.findByIdAndDelete(id);
        if (!college) {
            return NextResponse.json({ error: "College not found" }, { status: 404 });
        }
        return NextResponse.json({ message: "College deleted successfully" });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

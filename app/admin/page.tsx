import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/mongodb";
import College from "@/models/College";
import Course from "@/models/Course";
import Lead from "@/models/Lead";
import StudentProfile from "@/models/StudentProfile";
import Shortlist from "@/models/Shortlist";
import Application from "@/models/Application";
import JosaaCutoff from "@/models/JosaaCutoff";
import StudentPrediction from "@/models/StudentPrediction";
import AdminDashboardClient from "./AdminDashboard";

export default async function AdminPage() {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any)?.role !== "admin") {
        redirect("/admin/login");
    }

    await connectDB();

    const [
        totalColleges, 
        totalCourses, 
        totalLeads, 
        totalProfiles, 
        totalShortlists, 
        totalApplications,
        totalCutoffs,
        totalPredictions
    ] = await Promise.all([
        College.countDocuments(),
        Course.countDocuments(),
        Lead.countDocuments(),
        StudentProfile.countDocuments(),
        Shortlist.countDocuments(),
        Application.countDocuments(),
        JosaaCutoff.countDocuments(),
        StudentPrediction.countDocuments()
    ]);

    // Fetch recent data sets
    const recentLeads = await Lead.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .populate('collegeId', 'name')
        .lean();

    const recentProfiles = await StudentProfile.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .lean();

    const recentShortlists = await Shortlist.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .populate('collegeIds', 'name')
        .lean();

    const recentApplications = await Application.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .populate('collegeId', 'name')
        .lean();

    const recentPredictions = await StudentPrediction.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .lean();

    return (
        <div className="min-h-screen bg-surface/30">
            <AdminDashboardClient
                initialStats={{ 
                    totalColleges, 
                    totalCourses, 
                    totalLeads,
                    totalProfiles,
                    totalShortlists,
                    totalApplications,
                    totalCutoffs,
                    totalPredictions
                }}
                initialData={{
                    leads: JSON.parse(JSON.stringify(recentLeads)),
                    profiles: JSON.parse(JSON.stringify(recentProfiles)),
                    shortlists: JSON.parse(JSON.stringify(recentShortlists)),
                    applications: JSON.parse(JSON.stringify(recentApplications)),
                    predictions: JSON.parse(JSON.stringify(recentPredictions)),
                }}
            />
        </div>
    );
}

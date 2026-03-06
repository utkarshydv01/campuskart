"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, Building2, BookOpen, Users, LogOut, CheckCircle2, AlertCircle, FileText, Bookmark, GraduationCap, LayoutList, Download, TrendingUp, Database } from "lucide-react";
import { signOut } from "next-auth/react";

export default function AdminDashboard({
    initialStats,
    initialData
}: {
    initialStats: any;
    initialData: {
      leads: any[];
      profiles: any[];
      shortlists: any[];
      applications: any[];
      predictions: any[];
    };
}) {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
    const [activeTab, setActiveTab] = useState<'leads' | 'profiles' | 'shortlists' | 'applications' | 'predictions'>('applications');
    const [cutoffFile, setCutoffFile] = useState<File | null>(null);
    const [cutoffUploading, setCutoffUploading] = useState(false);
    const [cutoffMessage, setCutoffMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
    const router = useRouter();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;

        setUploading(true);
        setMessage(null);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/import", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            if (res.ok) {
                setMessage({ text: `Success: ${data.message} (${data.count || 0} records inserted)`, type: 'success' });
                setFile(null);
                const fileInput = document.getElementById("csv-upload") as HTMLInputElement;
                if (fileInput) fileInput.value = "";
                router.refresh();
            } else {
                setMessage({ text: `Error: ${data.error}`, type: 'error' });
            }
        } catch (err: any) {
            setMessage({ text: `Error: ${err.message}`, type: 'error' });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                    <p className="text-foreground/60 text-sm mt-1">Manage infrastructure and review student activity.</p>
                </div>
                <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-danger/10 text-danger rounded-xl transition-colors font-medium text-sm border border-danger/20 shrink-0"
                >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4 mb-8">
                {[
                  { label: 'Colleges', value: initialStats.totalColleges, icon: Building2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { label: 'Courses', value: initialStats.totalCourses, icon: BookOpen, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
                  { label: 'Basic Leads', value: initialStats.totalLeads, icon: Users, color: 'text-gray-500', bg: 'bg-gray-500/10' },
                  { label: 'Detailed Profiles', value: initialStats.totalProfiles, icon: GraduationCap, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                  { label: 'Saved Shortlists', value: initialStats.totalShortlists, icon: Bookmark, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                  { label: 'Applications', value: initialStats.totalApplications, icon: FileText, color: 'text-rose-500', bg: 'bg-rose-500/10' },
                  { label: 'JoSAA Cutoffs', value: initialStats.totalCutoffs || 0, icon: Database, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
                  { label: 'Predictions', value: initialStats.totalPredictions || 0, icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                ].map((stat, i) => (
                    <div key={i} className="glass-panel p-5 rounded-2xl flex flex-col justify-between group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
                            <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mt-1">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                {/* Left Column: Import Tool */}
                <div className="xl:col-span-1">
                    <div className="glass-panel p-6 sm:p-8 rounded-2xl sticky top-28 mb-8">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
                                <UploadCloud className="w-5 h-5 text-primary" />
                                Import College Data
                            </h2>
                            <p className="text-sm text-foreground/60 leading-relaxed">
                                Upload a CSV file to sync colleges.
                            </p>
                        </div>

                        <form onSubmit={handleUpload} className="space-y-4">
                            <div className="relative border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-foreground/5 transition-colors cursor-pointer group">
                                <input
                                    type="file"
                                    id="csv-upload"
                                    accept=".csv"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    required
                                />
                                <UploadCloud className="w-8 h-8 text-foreground/40 mb-3 group-hover:text-primary transition-colors" />
                                <span className="text-sm font-medium line-clamp-1 px-2">{file ? file.name : 'Drop CSV here'}</span>
                            </div>

                            <button type="submit" className="btn-primary w-full py-3" disabled={uploading || !file}>
                                {uploading ? "Importing..." : "Upload CSV"}
                            </button>

                            {message && (
                                <div className={`max-h-32 overflow-y-auto mt-4 p-4 rounded-xl text-sm flex items-start gap-3 animate-fade-in ${message.type === 'success' ? 'bg-secondary/10 text-secondary border border-secondary/20' : 'bg-danger/10 text-danger border border-danger/20'}`}>
                                    {message.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                                    <p className="leading-snug pt-0.5">{message.text}</p>
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                {/* Right Column: Data Tables */}
                <div className="xl:col-span-3">
                    <div className="glass-panel p-0 sm:p-0 rounded-2xl overflow-hidden min-h-[600px] flex flex-col">
                        
                        {/* Tab Headers */}
                        <div className="flex border-b border-border overflow-x-auto hide-scrollbar bg-surface/50">
                            {[
                                { id: 'applications', label: 'College Applications', icon: FileText },
                                { id: 'profiles', label: 'Student Profiles (Step 1)', icon: GraduationCap },
                                { id: 'shortlists', label: 'Saved Shortlists (Step 2)', icon: Bookmark },
                                { id: 'predictions', label: 'JEE Predictions', icon: TrendingUp },
                                { id: 'leads', label: 'Basic Leads', icon: Users },
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`flex items-center gap-2 px-6 py-4 font-semibold text-sm whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id ? 'border-primary text-primary bg-background' : 'border-transparent text-foreground/60 hover:text-foreground hover:bg-foreground/5'}`}
                                >
                                    <tab.icon className="w-4 h-4" /> {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="p-0 overflow-x-auto flex-1">
                            
                            {/* Applications Tab */}
                            {activeTab === 'applications' && (
                                <table className="w-full text-left border-collapse min-w-[800px]">
                                    <thead>
                                        <tr className="bg-foreground/[0.02]">
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Date</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Applicant</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Target College & Course</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Status</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Documents</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {initialData.applications.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-foreground/50">No applications received yet.</td></tr>}
                                        {initialData.applications.map((app: any) => (
                                            <tr key={app._id} className="hover:bg-foreground/[0.01] transition-colors">
                                                <td className="py-4 px-6 text-sm text-foreground/70">{new Date(app.createdAt).toLocaleDateString()}</td>
                                                <td className="py-4 px-6">
                                                    <div className="font-semibold text-foreground">{app.name}</div>
                                                    <div className="text-xs text-foreground/60">{app.email}</div>
                                                    <div className="text-xs text-foreground/50">{app.phone}</div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="font-semibold text-primary">{app.collegeId?.name || 'Unknown College'}</div>
                                                    <div className="text-sm mt-0.5">{app.course}</div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span className="inline-flex bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-xs font-bold uppercase">{app.status}</span>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <a href={app.documentUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm text-blue-600 hover:underline font-medium">
                                                        <FileText className="w-4 h-4" /> View PDF
                                                    </a>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                            {/* Profiles Tab */}
                            {activeTab === 'profiles' && (
                                <table className="w-full text-left border-collapse min-w-[1000px]">
                                    <thead>
                                        <tr className="bg-foreground/[0.02]">
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Date</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Student</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Academics</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Preferences</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {initialData.profiles.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-foreground/50">No student profiles captured.</td></tr>}
                                        {initialData.profiles.map((profile: any) => (
                                            <tr key={profile._id} className="hover:bg-foreground/[0.01]">
                                                <td className="py-4 px-6 text-sm text-foreground/70">{new Date(profile.createdAt).toLocaleDateString()}</td>
                                                <td className="py-4 px-6">
                                                    <div className="font-semibold text-foreground">{profile.name}</div>
                                                    <div className="text-xs text-foreground/60">{profile.email}</div>
                                                    <div className="text-xs text-foreground/50">{profile.phone}</div>
                                                </td>
                                                <td className="py-4 px-6 text-sm">
                                                    <div><span className="text-foreground/50">JEE Rank:</span> <span className="font-medium">{profile.jeeRank || 'N/A'}</span></div>
                                                    <div><span className="text-foreground/50">12th Grade:</span> <span className="font-medium">{profile.percentage12th ? `${profile.percentage12th}%` : 'N/A'}</span></div>
                                                    <div><span className="text-foreground/50">Category:</span> <span className="font-medium">{profile.category}</span></div>
                                                </td>
                                                <td className="py-4 px-6 text-sm">
                                                    <div><span className="text-foreground/50">Branch:</span> <span className="font-medium">{profile.preferredBranch}</span></div>
                                                    <div><span className="text-foreground/50">State:</span> <span className="font-medium">{profile.preferredState}</span></div>
                                                    <div><span className="text-foreground/50">Budget:</span> <span className="font-medium">{profile.budget} Lakhs</span></div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                            {/* Shortlists Tab */}
                            {activeTab === 'shortlists' && (
                                <table className="w-full text-left border-collapse min-w-[600px]">
                                    <thead>
                                        <tr className="bg-foreground/[0.02]">
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Date Saved</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">User Email</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Shortlisted Colleges</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {initialData.shortlists.length === 0 && <tr><td colSpan={3} className="p-8 text-center text-foreground/50">No shortlists saved.</td></tr>}
                                        {initialData.shortlists.map((shortlist: any) => (
                                            <tr key={shortlist._id} className="hover:bg-foreground/[0.01]">
                                                <td className="py-4 px-6 text-sm text-foreground/70">{new Date(shortlist.createdAt).toLocaleDateString()}</td>
                                                <td className="py-4 px-6 font-medium">{shortlist.email}</td>
                                                <td className="py-4 px-6">
                                                    <div className="flex flex-wrap gap-2">
                                                        {shortlist.collegeIds.map((c: any) => (
                                                            <span key={c._id} className="bg-surface border border-border px-3 py-1 text-xs rounded-full shadow-sm text-foreground/80 font-medium whitespace-nowrap">
                                                                {c.name}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                            {/* Leads Tab */}
                            {activeTab === 'leads' && (
                                <table className="w-full text-left border-collapse min-w-[700px]">
                                    <thead>
                                        <tr className="bg-foreground/[0.02]">
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50 w-32">Date</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Student Info</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">Target Course</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50">College</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {initialData.leads.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-foreground/50">No basic leads found.</td></tr>}
                                        {initialData.leads.map((lead: any) => (
                                            <tr key={lead._id} className="hover:bg-foreground/[0.01] transition-colors">
                                                <td className="py-4 px-6 text-sm text-foreground/70">
                                                    {new Date(lead.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="font-medium text-foreground">{lead.studentName}</div>
                                                    <div className="text-sm text-foreground/60 mt-0.5">{lead.email}</div>
                                                    <div className="text-xs text-foreground/50 mt-0.5">{lead.phone}</div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span className="inline-flex bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-md text-xs font-semibold">
                                                        {lead.courseInterested}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-sm font-medium text-foreground/80">
                                                    {lead.collegeId?.name || <span className="text-foreground/40 italic">Unknown</span>}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                            {/* Predictions Tab */}
                            {activeTab === 'predictions' && (
                                <table className="w-full">
                                    <thead className="bg-foreground/[0.02] sticky top-0">
                                        <tr>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50 text-left w-32">Date</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50 text-left">Student</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50 text-left">Rank / Category</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50 text-left">Branch</th>
                                            <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-foreground/50 text-left">Colleges</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {initialData.predictions.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-foreground/50">No predictions saved yet.</td></tr>}
                                        {initialData.predictions.map((pred: any) => (
                                            <tr key={pred._id} className="hover:bg-foreground/[0.01] transition-colors">
                                                <td className="py-4 px-6 text-sm text-foreground/70">
                                                    {new Date(pred.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="font-medium text-foreground">{pred.name}</div>
                                                    <div className="text-sm text-foreground/60 mt-0.5">{pred.email}</div>
                                                    {pred.phone && <div className="text-xs text-foreground/50 mt-0.5">{pred.phone}</div>}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span className="inline-flex bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-md text-xs font-semibold">
                                                        Rank {pred.rank}
                                                    </span>
                                                    <div className="text-xs text-foreground/50 mt-1">{pred.category}</div>
                                                </td>
                                                <td className="py-4 px-6 text-sm text-foreground/80">{pred.branch || 'All'}</td>
                                                <td className="py-4 px-6 text-sm text-foreground/80">{pred.predicted_colleges?.length || 0} colleges</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

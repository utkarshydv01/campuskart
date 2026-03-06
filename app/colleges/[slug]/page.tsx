import { notFound } from "next/navigation";
import Image from "next/image";
import connectDB from "@/lib/mongodb";
import College from "@/models/College";
import Course from "@/models/Course";
import ApplyForm from "./ApplyForm";
import { SaveButton } from "@/components/SaveButton";
import type { Metadata } from 'next';
import { MapPin, Trophy, Building2, Calendar, CheckCircle2, ChevronRight, GraduationCap } from "lucide-react";
import Link from "next/link";

async function getCollege(slug: string) {
    try {
        await connectDB();
        const college = await College.findOne({ slug }).lean();
        if (!college) return null;

        // In a real app we'd fetch courses dynamically based on collegeId. 
        // Here we'll mock some courses based on college type if none found
        let courses = await Course.find({ collegeId: college._id }).lean();
        if (courses.length === 0) {
            courses = [
                { _id: "1", name: "B.Tech Computer Science", level: "Undergraduate", fees: 150000, duration: "4 Years" },
                { _id: "2", name: "B.Tech Electronics", level: "Undergraduate", fees: 140000, duration: "4 Years" },
                { _id: "3", name: "Master of Business Administration", level: "Postgraduate", fees: 250000, duration: "2 Years" },
            ] as any;
        }

        return {
            college: JSON.parse(JSON.stringify(college)),
            courses: JSON.parse(JSON.stringify(courses))
        };
    } catch (err) {
        console.error(err);
        return null;
    }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const data = await getCollege(slug);
    if (!data) {
        return { title: 'College Not Found' };
    }
    return {
        title: `${data.college.name} - Admission, Courses, Fees`,
        description: `Discover courses, fees, rankings, and placement details for ${data.college.name}, located in ${data.college.location?.city}.`,
    };
}

export default async function CollegeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const data = await getCollege(slug);

    if (!data) {
        notFound();
    }

    const { college, courses } = data;

    return (
        <div className="animate-fade-in bg-surface/50 min-h-screen">
            {/* Hero Cover Image */}
            <div className="relative h-[30vh] sm:h-[40vh] md:h-[50vh] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/30 z-10" />
                <img
                    src={college.coverImage || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'}
                    alt="Cover"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-24 sm:-mt-32 pb-24">
                {/* Breadcrumb */}
                <div className="flex items-center text-sm mb-6 text-white/80">
                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <Link href="/colleges" className="hover:text-white transition-colors">Colleges</Link>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <span className="text-white font-medium truncate">{college.name}</span>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Main Content Area */}
                    <div className="lg:w-[65%] xl:w-[70%] space-y-8">
                        {/* Header Card */}
                        <div className="glass-panel p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                            <img
                                src={college.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(college.name)}&background=random&size=200`}
                                alt={`${college.name} Logo`}
                                className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl shadow-md border border-border bg-white p-2 object-contain"
                            />

                            <div className="flex-1 w-full">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
                                        {college.name}
                                    </h1>
                                    <div className="shrink-0 flex items-center justify-center">
                                        <SaveButton collegeId={college._id.toString()} />
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/70 mb-4">
                                    <div className="flex items-center gap-1.5 bg-surface border border-border px-3 py-1.5 rounded-lg">
                                        <MapPin className="w-4 h-4 text-primary" />
                                        <span>{college.location?.city}, {college.location?.state}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 bg-surface border border-border px-3 py-1.5 rounded-lg">
                                        <Building2 className="w-4 h-4 text-secondary" />
                                        <span>{college.type}</span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {college.establishedYear && (
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-foreground/5 text-foreground/80">
                                            <Calendar className="w-3.5 h-3.5" /> Est. {college.establishedYear}
                                        </span>
                                    )}
                                    {college.ranking && (
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 border border-yellow-500/20">
                                            <Trophy className="w-3.5 h-3.5" /> Rank #{college.ranking}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Navigation Tabs (Visual only for now) */}
                        <div className="flex overflow-x-auto gap-1 border-b border-border hide-scrollbar">
                            {['Overview', 'Courses & Fees', 'Placements', 'Reviews'].map((tab, i) => (
                                <button key={i} className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${i === 0 ? 'border-primary text-primary' : 'border-transparent text-foreground/60 hover:text-foreground hover:bg-surface/50'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* About Section */}
                        <section className="glass-panel p-6 sm:p-8" id="about">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-primary rounded-full" />
                                About Institution
                            </h2>
                            <div className="prose dark:prose-invert max-w-none text-foreground/80 leading-relaxed text-base">
                                <p>{college.about || `${college.name} is a premier institution renowned for its academic excellence and vibrant campus life. Located in the heart of ${college.location?.city}, it offers a diverse range of undergraduate and postgraduate programs.`}</p>
                            </div>
                        </section>

                        {/* Courses Section */}
                        <section className="glass-panel p-6 sm:p-8 overflow-hidden" id="courses">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <div className="w-1.5 h-6 bg-secondary rounded-full" />
                                    Courses & Fees
                                </h2>
                            </div>

                            <div className="overflow-x-auto -mx-6 sm:mx-0">
                                <table className="w-full text-left border-collapse min-w-[600px]">
                                    <thead>
                                        <tr className="border-b border-border bg-foreground/5">
                                            <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Course Name</th>
                                            <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Level</th>
                                            <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Duration</th>
                                            <th className="py-4 px-6 font-semibold text-sm text-foreground/70 text-right">Tuition Fees</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {courses.map((course: any) => (
                                            <tr key={course._id} className="hover:bg-foreground/[0.02] transition-colors group">
                                                <td className="py-5 px-6">
                                                    <div className="font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                                                        <GraduationCap className="w-4 h-4 text-primary" />
                                                        {course.name}
                                                    </div>
                                                </td>
                                                <td className="py-5 px-6 text-sm text-foreground/70">
                                                    <span className="bg-surface border border-border px-2.5 py-1 rounded-md">
                                                        {course.level}
                                                    </span>
                                                </td>
                                                <td className="py-5 px-6 text-sm text-foreground/70">{course.duration}</td>
                                                <td className="py-5 px-6 text-right font-semibold text-primary">₹{course.fees.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar Area */}
                    <div className="lg:w-[35%] xl:w-[30%]">
                        <div className="sticky top-28 space-y-6">
                            {/* Apply Now Widget */}
                            <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden ring-1 ring-primary/20">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

                                <div className="mb-6 relative z-10">
                                    <h2 className="text-2xl font-bold mb-2">Interested in {college.name}?</h2>
                                    <p className="text-sm text-foreground/70 line-clamp-2">Fill out the form to request expert counseling and admission details from our team.</p>
                                </div>

                                <div className="relative z-10">
                                    <ApplyForm collegeId={college._id} courses={courses} />
                                </div>
                            </div>

                            {/* Key Features Widget */}
                            <div className="glass-panel p-6 rounded-2xl pt-6">
                                <h3 className="font-semibold mb-4 text-lg">Why choose {college.name}?</h3>
                                <ul className="space-y-3">
                                    {['Top ranked faculty', 'Modern infrastructure', '100% placement assistance', 'Global alumni network'].map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-foreground/70">
                                            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

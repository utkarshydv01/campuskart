"use client";

import { useEffect, useState } from "react";
import { useSaved } from "@/components/SavedContext";
import Link from "next/link";
import { SaveButton } from "@/components/SaveButton";
import { MapPin, Building2, Trophy, BookOpen, Heart } from "lucide-react";

export default function DashboardPage() {
    const { savedIds } = useSaved();
    const [colleges, setColleges] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchSaved() {
            if (savedIds.length === 0) {
                setColleges([]);
                setLoading(false);
                return;
            }

            try {
                const res = await fetch("/api/colleges/saved", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ids: savedIds })
                });
                const data = await res.json();
                setColleges(data.colleges || []);
            } catch (err) {
                console.error("Failed to fetch saved colleges", err);
            } finally {
                setLoading(false);
            }
        }

        fetchSaved();
    }, [savedIds]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-3 tracking-tight flex items-center gap-3">
                    <Heart className="w-8 h-8 text-primary" />
                    Your Dashboard
                </h1>
                <p className="text-foreground/70 text-lg">Manage your saved and favorite colleges.</p>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-48 bg-surface border border-border rounded-2xl"></div>
                    ))}
                </div>
            ) : colleges.length === 0 ? (
                <div className="glass-panel p-16 text-center rounded-2xl flex flex-col items-center justify-center border-dashed border-2 min-h-[400px]">
                    <div className="w-16 h-16 bg-foreground/5 rounded-full flex items-center justify-center mb-6">
                        <Heart className="w-8 h-8 text-foreground/40" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3">No colleges saved yet</h3>
                    <p className="text-foreground/60 max-w-md mx-auto mb-8">
                        Browse our extensive list of colleges and save the ones you are interested in.
                    </p>
                    <Link href="/colleges" className="btn-primary">Browse Colleges</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {colleges.map((college: any) => (
                        <div key={college._id} className="glass-panel overflow-hidden flex flex-row group hover:-translate-y-1 transition-all duration-300 hover:shadow-lg">
                            <Link
                                href={`/colleges/${college.slug}`}
                                className="w-48 shrink-0 bg-cover bg-center block"
                                style={{ backgroundImage: `url(${college.coverImage || 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'})` }}
                            />
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <div>
                                        <Link href={`/colleges/${college.slug}`} className="no-underline text-inherit">
                                            <h2 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">{college.name}</h2>
                                        </Link>
                                        <div className="flex items-center gap-1.5 text-foreground/60 text-sm mt-1">
                                            <MapPin className="w-4 h-4 shrink-0" />
                                            <span>{college.location?.city}, {college.location?.state}</span>
                                        </div>
                                    </div>
                                    <SaveButton collegeId={college._id} />
                                </div>

                                <div className="mt-auto pt-4 border-t border-border/50 flex items-center gap-4 text-sm">
                                    {college.type && (
                                        <div className="flex items-center gap-1.5 text-foreground/60">
                                            <Building2 className="w-4 h-4" />
                                            <span>{college.type}</span>
                                        </div>
                                    )}
                                    {college.ranking && (
                                        <div className="flex items-center gap-1.5 text-yellow-600">
                                            <Trophy className="w-4 h-4" />
                                            <span>#{college.ranking}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

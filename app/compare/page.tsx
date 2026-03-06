"use client";

import { useEffect, useState, Suspense, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, X, ArrowRight, LayoutGrid, AlertCircle, ChevronRight, Search, Filter, Bookmark, Check } from "lucide-react";

function CompareContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const idsParam = searchParams.get("ids");

    const [colleges, setColleges] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [allColleges, setAllColleges] = useState<any[]>([]);
    
    // Filter states
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [branch, setBranch] = useState("");
    const [maxFees, setMaxFees] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [savedSuccess, setSavedSuccess] = useState(false);
    const [email, setEmail] = useState(""); // For saving shortlist

    useEffect(() => {
        async function fetchColleges() {
            setLoading(true);
            // Fetch compared colleges
            if (idsParam) {
                const ids = idsParam.split(",");
                try {
                    const res = await fetch("/api/colleges/saved", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ ids })
                    });
                    const data = await res.json();
                    setColleges(data.colleges || []);
                } catch (err) {
                    console.error("Failed to fetch compare data", err);
                }
            } else {
                setColleges([]);
            }

            // Fetch all for filtering
            try {
                const resList = await fetch("/api/colleges?limit=200");
                const listData = await resList.json();
                setAllColleges(listData.colleges || []);
            } catch (err) {
                console.error("Failed to fetch all colleges", err);
            }

            setLoading(false);
        }
        fetchColleges();
    }, [idsParam]);

    const handleAdd = (idToAdd: string) => {
        const currentIds = idsParam ? idsParam.split(",") : [];
        if (!currentIds.includes(idToAdd)) {
            currentIds.push(idToAdd);
            router.push(`/compare?ids=${currentIds.join(",")}`);
        }
    };

    const handleRemove = (idToRemove: string) => {
        const currentIds = idsParam ? idsParam.split(",") : [];
        const newIds = currentIds.filter(id => id !== idToRemove);
        if (newIds.length > 0) {
            router.push(`/compare?ids=${newIds.join(",")}`);
        } else {
            router.push(`/compare`);
        }
    };

    const handleSaveShortlist = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || colleges.length === 0) return;
        setIsSaving(true);
        try {
            const res = await fetch('/api/shortlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email,
                    collegeIds: colleges.map(c => c._id)
                })
            });
            const data = await res.json();
            if (data.success) {
                setSavedSuccess(true);
                setTimeout(() => setSavedSuccess(false), 3000);
                setEmail("");
            }
        } catch (error) {
            console.error("Failed to save shortlist", error);
        } finally {
            setIsSaving(false);
        }
    };

    const filteredColleges = useMemo(() => {
        return allColleges.filter(c => {
            if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
            
            if (location && c.location?.state && !c.location.state.toLowerCase().includes(location.toLowerCase()) && 
                c.location?.city && !c.location.city.toLowerCase().includes(location.toLowerCase())) {
                return false;
            }
            
            if (branch && c.course && !c.course.toLowerCase().includes(branch.toLowerCase())) return false;
            
            // Basic fees parsing (assuming strings like "5.19 L" or "10 L")
            if (maxFees && c.fees) {
                const feesMatch = c.fees.match(/([\d.]+)/);
                if (feesMatch) {
                    const feeValue = parseFloat(feesMatch[1]);
                    if (feeValue > parseFloat(maxFees)) return false;
                }
            }
            return true;
        });
    }, [allColleges, search, location, branch, maxFees]);

    // Unique values for dropdowns
    const locations = Array.from(new Set(allColleges.map(c => c.location?.state).filter(Boolean)));
    const branches = ["Computer Science", "Mechanical", "Civil", "Electrical", "Electronics", "Information Technology"];

    return (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in min-h-[80vh] flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar Filters */}
            <div className="w-full lg:w-[320px] shrink-0">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                    <div className="flex items-center gap-2 mb-6">
                        <Filter className="w-5 h-5 text-[#C0392B]" />
                        <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>
                            Find Colleges
                        </h2>
                    </div>

                    <div className="space-y-5">
                        <div className="relative">
                            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <input 
                                type="text"
                                placeholder="Search by name..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4A853] outline-none text-sm"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Location</label>
                            <select value={location} onChange={e => setLocation(e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4A853] outline-none text-sm">
                                <option value="">All Locations</option>
                                {locations.map((loc: any, i) => <option key={i} value={loc}>{loc}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Branch / Course</label>
                            <select value={branch} onChange={e => setBranch(e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4A853] outline-none text-sm">
                                <option value="">All Branches</option>
                                {branches.map((b, i) => <option key={i} value={b}>{b}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Max Fees (Lakhs/yr)</label>
                            <select value={maxFees} onChange={e => setMaxFees(e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#D4A853] outline-none text-sm">
                                <option value="">No Limit</option>
                                <option value="2">Under 2 Lakhs</option>
                                <option value="5">Under 5 Lakhs</option>
                                <option value="10">Under 10 Lakhs</option>
                                <option value="15">Under 15 Lakhs</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-8">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Available to Compare ({filteredColleges.length})</p>
                        <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2 hide-scrollbar">
                            {filteredColleges.map(c => {
                                const isAdded = colleges.some(cmp => cmp._id === c._id);
                                return (
                                    <div key={c._id} className="flex flex-col p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200">
                                        <p className="text-sm font-semibold text-gray-800 line-clamp-1 mb-1">{c.name}</p>
                                        <div className="flex justify-between items-center mt-1">
                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                {c.ranking && <span className="text-[#D4A853] font-bold">#{c.ranking}</span>} {c.location?.state}
                                            </span>
                                            <button 
                                                onClick={() => handleAdd(c._id)}
                                                disabled={isAdded || colleges.length >= 3}
                                                className={`text-xs px-2 py-1 rounded transition-colors ${isAdded ? 'bg-green-100 text-green-700' : 'bg-[#0A1628] text-white hover:bg-[#D4A853] disabled:opacity-50 disabled:cursor-not-allowed'}`}
                                            >
                                                {isAdded ? 'Added' : 'Add'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Comparison Area */}
            <div className="flex-1">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-3 tracking-tight flex items-center gap-3 text-[#0A1628]" style={{ fontFamily: "'Playfair Display', serif" }}>
                        College Comparison
                    </h1>
                    <p className="text-gray-500 text-lg">
                        Put up to 3 colleges side-by-side to make your best decision.
                    </p>
                </div>

                {colleges.length >= 3 && (
                    <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p className="text-sm font-medium">You have reached the maximum limit of 3 colleges for comparison.</p>
                    </div>
                )}

                {loading ? (
                    <div className="flex gap-4 animate-pulse">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex-1 h-[500px] bg-gray-100 rounded-2xl"></div>
                        ))}
                    </div>
                ) : colleges.length === 0 ? (
                    <div className="bg-white p-16 text-center rounded-2xl flex flex-col items-center justify-center border-dashed border-2 border-gray-200 shadow-sm min-h-[400px]">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                            <LayoutGrid className="w-10 h-10 text-gray-300" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">Nothing to compare yet</h3>
                        <p className="text-gray-500 max-w-md mx-auto mb-8">
                            Use the sidebar on the left to search, filter, and add colleges you want to evaluate side-by-side.
                        </p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr>
                                        {/* Empty Top-Left Cell */}
                                        <th className="p-4 border-b border-gray-100 w-48 bg-gray-50/50"></th>
                                        
                                        {/* College Headers */}
                                        {colleges.map((college) => (
                                            <th key={college._id} className="p-6 border-b border-gray-100 border-l min-w-[280px] bg-white relative group">
                                                <button
                                                    onClick={() => handleRemove(college._id)}
                                                    className="absolute top-4 right-4 w-8 h-8 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white rounded-full flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                                <div className="flex flex-col items-center text-center">
                                                    <img
                                                        src={college.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(college.name)}&background=random`}
                                                        alt={college.name}
                                                        className="w-16 h-16 rounded-xl mb-4 shadow-sm border border-gray-100 bg-white"
                                                    />
                                                    <h3 className="font-bold text-lg text-gray-800 line-clamp-2 mb-2">{college.name}</h3>
                                                    <Link href={`/colleges/${college.slug}`} className="text-[#C0392B] text-xs font-semibold hover:underline flex items-center gap-1">
                                                        View Details <ArrowRight className="w-3 h-3" />
                                                    </Link>
                                                </div>
                                            </th>
                                        ))}
                                        
                                        {/* Empty Headers */}
                                        {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                                            <th key={`empty-hdr-${i}`} className="p-6 border-b border-gray-100 border-l border-dashed border-gray-200 bg-gray-50/30 text-center min-w-[280px]">
                                                <div className="text-gray-400 flex flex-col items-center">
                                                    <Plus className="w-8 h-8 mb-2 opacity-50" />
                                                    <span className="text-sm font-medium">Add College</span>
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {[
                                        { label: 'Location', key: (c: any) => `${c.location?.city || ''}, ${c.location?.state || ''}` },
                                        { label: 'NIRF Ranking', key: (c: any) => c.ranking ? <span className="text-[#D4A853] font-bold">#{c.ranking}</span> : 'N/A' },
                                        { label: 'Top Course', key: (c: any) => c.course || 'N/A' },
                                        { label: 'Average Package', key: (c: any) => c.averagePackage || 'N/A' },
                                        { label: 'Fees', key: (c: any) => c.fees || 'N/A' },
                                        { label: 'Institution Type', key: (c: any) => c.type || 'Private' },
                                    ].map((row, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="p-4 font-semibold text-gray-500 border-b border-gray-100 bg-gray-50/50">{row.label}</td>
                                            {colleges.map(c => (
                                                <td key={`${c._id}-${idx}`} className="p-4 border-b border-l border-gray-100 text-center text-gray-700 font-medium">
                                                    {row.key(c)}
                                                </td>
                                            ))}
                                            {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                                                <td key={`empty-cell-${idx}-${i}`} className="p-4 border-b border-l border-gray-100 border-dashed bg-gray-50/30"></td>
                                            ))}
                                        </tr>
                                    ))}
                                    
                                    {/* Action Row */}
                                    <tr>
                                        <td className="p-4 bg-gray-50/50"></td>
                                        {colleges.map(c => (
                                            <td key={`${c._id}-action`} className="p-6 border-l border-gray-100 text-center">
                                                <Link href={`/colleges/${c.slug}`} className="block w-full py-2.5 px-4 rounded-lg bg-[#0A1628] text-white hover:bg-[#D4A853] transition-colors font-semibold text-sm">
                                                    Apply Now
                                                </Link>
                                            </td>
                                        ))}
                                        {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                                            <td key={`empty-action-${i}`} className="p-6 border-l border-gray-100 border-dashed bg-gray-50/30"></td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Shortlist Save Functionality */}
                {colleges.length > 0 && (
                    <div className="mt-8 bg-[#0A1628] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                        <div className="text-white">
                            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                                <Bookmark className="w-6 h-6 text-[#D4A853]" /> Save your Shortlist
                            </h3>
                            <p className="text-gray-400 text-sm max-w-md">
                                Don't lose your research. Enter your email to quickly save these {colleges.length} colleges to your profile wishlist.
                            </p>
                        </div>
                        
                        <form onSubmit={handleSaveShortlist} className="flex-1 max-w-md w-full relative">
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Enter your email address..."
                                className="w-full pl-4 pr-32 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#D4A853] outline-none"
                            />
                            <button 
                                type="submit"
                                disabled={isSaving || savedSuccess || !email}
                                className="absolute right-1 top-1 bottom-1 px-6 rounded-lg font-bold text-sm transition-all disabled:opacity-50"
                                style={{ background: savedSuccess ? '#22c55e' : '#D4A853', color: savedSuccess ? '#fff' : '#0A1628' }}
                            >
                                {isSaving ? 'Saving...' : savedSuccess ? <Check className="w-5 h-5" /> : 'Save List'}
                            </button>
                        </form>
                    </div>
                )}

            </div>
        </div>
    );
}

export default function ComparePage() {
    return (
        <Suspense fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-[#C0392B] border-t-transparent rounded-full animate-spin"></div>
            </div>
        }>
            <CompareContent />
        </Suspense>
    );
}

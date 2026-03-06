"use client";

import { useEffect, useState, Suspense } from "react";
import CollegeLogo from "@/components/CollegeLogo";
import CollegeCardBanner from "@/components/CollegeCardBanner";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ChevronRight, ChevronDown, X, ExternalLink, Calendar, BookOpen, GraduationCap, MapPin, ArrowUpDown, IndianRupee, TrendingUp, Clock } from "lucide-react";
import Link from "next/link";

interface CollegeEntry {
    Name: string;
    Location: string;
    Course: string;
    Fees: string;
    Duration: string;
    URL: string;
    Mode_of_Examination: string;
    Cutoff_Criteria: string;
    Last_Date_to_Apply: string;
    Average_Package?: string;
    logo_url?: string;
    campus_image?: string;
    nirf_rank?: number | string;
}

function CollegesContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [colleges, setColleges] = useState<CollegeEntry[]>([]);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);
    const [availableCourses, setAvailableCourses] = useState<string[]>([]);
    const [availableLocations, setAvailableLocations] = useState<string[]>([]);

    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || "");
    const [courseFilter, setCourseFilter] = useState(searchParams.get('course') || "");
    const [locationFilter, setLocationFilter] = useState(searchParams.get('location') || "");
    const [cityFilter, setCityFilter] = useState(searchParams.get('city') || "");
    const [sortBy, setSortBy] = useState(searchParams.get('sort') || "name");
    const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
    const [loading, setLoading] = useState(true);
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    const fetchColleges = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (searchQuery) params.append("q", searchQuery);
            if (courseFilter) params.append("course", courseFilter);
            if (locationFilter) params.append("location", locationFilter);
            if (cityFilter) params.append("city", cityFilter);
            params.append("sort", sortBy);
            params.append("page", page.toString());
            params.append("limit", "12");

            router.push(`/colleges?${params.toString()}`, { scroll: false });

            const res = await fetch(`/api/colleges/search?${params.toString()}`);
            const data = await res.json();

            setColleges(data.colleges || []);
            setTotal(data.total || 0);
            setPages(data.pages || 1);
            if (data.filters) {
                setAvailableCourses(data.filters.courses || []);
                setAvailableLocations(data.filters.locations || []);
            }
        } catch (error) {
            console.error("Failed to fetch colleges:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchColleges();
    }, [page, sortBy, cityFilter]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        fetchColleges();
        setIsMobileFiltersOpen(false);
    };

    const handleClear = () => {
        setSearchQuery("");
        setCourseFilter("");
        setLocationFilter("");
        setCityFilter("");
        setSortBy("name");
        setPage(1);
        router.push('/colleges');
        setTimeout(fetchColleges, 0);
    };

    const hasFilters = searchQuery || courseFilter || locationFilter || cityFilter;

    const getBranchColor = (course: string): string => {
        if (course.includes("Computer Science")) return "#2563EB";
        if (course.includes("Artificial Intelligence")) return "#7C3AED";
        if (course.includes("Data Science")) return "#059669";
        if (course.includes("Cyber Security")) return "#DC2626";
        if (course.includes("Information Technology")) return "#D97706";
        return "#6B7280";
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 animate-fade-in">
            {/* Breadcrumb */}
            <div className="flex items-center text-sm text-gray-500 mb-8">
                <Link href="/" className="hover:text-[#C0392B] transition-colors">Home</Link>
                <ChevronRight className="w-4 h-4 mx-2 text-gray-300" />
                <span className="text-gray-900 font-medium">Browse Colleges</span>
            </div>

            {/* Header */}
            <div className="mb-10">
                <p className="section-label mb-3">Academic Directory</p>
                <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>
                    Explore Institutions
                </h1>
                <p className="text-gray-500 text-lg">
                    Showing <span className="font-bold text-gray-900">{colleges.length}</span> of{" "}
                    <span className="font-bold" style={{ color: '#C0392B' }}>{total}</span> programs
                    {cityFilter ? (
                        <> in <span className="font-bold text-gray-900">{cityFilter}</span>
                            <button onClick={() => { setCityFilter(""); setPage(1); setTimeout(fetchColleges, 0); }}
                                className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full transition-colors"
                                style={{ background: 'rgba(192,57,43,0.1)', color: '#C0392B' }}>
                                × Clear city
                            </button>
                        </>
                    ) : hasFilters ? " matching your filters" : ""}
                </p>
            </div>

            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6 flex gap-3">
                <button
                    onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all bg-gray-50 border border-gray-200 text-gray-800"
                >
                    <SlidersHorizontal className="w-4 h-4" />
                    {isMobileFiltersOpen ? "Hide Filters" : "Show Filters"}
                </button>
                {hasFilters && (
                    <button onClick={handleClear} className="px-4 py-3 rounded-lg text-sm border border-gray-200 bg-white" style={{ color: '#C0392B' }}>
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar */}
                <aside className={`lg:w-80 flex-shrink-0 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
                    <div className="uni-card p-6 sticky top-28">
                        <div className="flex items-center justify-between mb-6 pb-4 border-b">
                            <h2 className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>
                                Filter & Search
                            </h2>
                            {hasFilters && (
                                <button onClick={handleClear} className="text-xs font-semibold" style={{ color: '#C0392B' }}>
                                    Clear all
                                </button>
                            )}
                        </div>

                        <form onSubmit={handleSearch} className="space-y-5">
                            {/* Search */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Search</label>
                                <div className="relative">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="College name, branch, city..."
                                        className="input-base pl-10"
                                    />
                                </div>
                            </div>

                            {/* Course / Branch Filter */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Branch / Course</label>
                                <div className="relative">
                                    <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <select
                                        value={courseFilter}
                                        onChange={(e) => setCourseFilter(e.target.value)}
                                        className="input-base pl-10 pr-8 appearance-none cursor-pointer"
                                    >
                                        <option value="">All Branches</option>
                                        {availableCourses.map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Location Filter */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <select
                                        value={locationFilter}
                                        onChange={(e) => setLocationFilter(e.target.value)}
                                        className="input-base pl-10 pr-8 appearance-none cursor-pointer"
                                    >
                                        <option value="">All Locations</option>
                                        {availableLocations.map(l => (
                                            <option key={l} value={l}>{l}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Sort */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Sort By</label>
                                <div className="relative">
                                    <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <select
                                        value={sortBy}
                                        onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
                                        className="input-base pl-10 pr-8 appearance-none cursor-pointer"
                                    >
                                        <option value="name">Name (A-Z)</option>
                                        <option value="fees_asc">Fees: Low to High</option>
                                        <option value="fees_desc">Fees: High to Low</option>
                                        <option value="pkg_desc">Package: High to Low</option>
                                        <option value="pkg_asc">Package: Low to High</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Quick branch chips */}
                            <div className="space-y-2 pt-2 border-t">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Quick Filters</label>
                                <div className="flex flex-wrap gap-2">
                                    {["Computer Science", "Artificial Intelligence", "Data Science", "Cyber Security", "Information Technology"].map(branch => {
                                        const isActive = courseFilter.toLowerCase().includes(branch.toLowerCase());
                                        return (
                                            <button
                                                key={branch}
                                                type="button"
                                                onClick={() => {
                                                    const matching = availableCourses.find(c => c.toLowerCase().includes(branch.toLowerCase()));
                                                    setCourseFilter(matching || branch);
                                                }}
                                                className="text-xs px-3 py-1.5 rounded-md font-semibold transition-all"
                                                style={{
                                                    background: isActive ? '#C0392B' : '#F3F4F6',
                                                    color: isActive ? 'white' : '#4B5563',
                                                    border: `1px solid ${isActive ? '#C0392B' : '#E5E7EB'}`,
                                                }}
                                            >
                                                {branch}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <button type="submit" className="btn-primary w-full mt-2">
                                Apply Filters
                            </button>
                        </form>
                    </div>
                </aside>

                {/* Main Grid */}
                <div className="flex-1 min-w-0">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="h-72 rounded-xl animate-shimmer bg-gray-100 border border-gray-200" />
                            ))}
                        </div>
                    ) : colleges.length === 0 ? (
                        <div className="uni-card p-16 text-center flex flex-col items-center justify-center min-h-[400px]">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 bg-gray-50">
                                <Search className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>No Results Found</h3>
                            <p className="text-gray-500 mb-8 max-w-sm">Try adjusting your filters or search with different keywords.</p>
                            <button onClick={handleClear} className="btn-accent-outline">Clear all filters</button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {colleges.map((college, idx) => (
                                <div key={idx} className="uni-card overflow-hidden animate-fade-in opacity-0 group" style={{ animationDelay: `${idx * 40}ms` }}>
                                    <CollegeCardBanner
                                        campusImage={college.campus_image}
                                        logoUrl={college.logo_url}
                                        name={college.Name}
                                        location={college.Location}
                                        index={idx}
                                        height="h-40"
                                    />

                                    <div className="p-5">
                                        {/* Header */}
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg font-bold mb-1 line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>
                                                    {college.Name}
                                                </h3>
                                            </div>
                                            <a
                                                href={college.URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-gray-50 hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        </div>

                                        {/* Course badge */}
                                        <div
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md mb-3"
                                            style={{
                                                background: `${getBranchColor(college.Course)}10`,
                                                color: getBranchColor(college.Course),
                                                border: `1px solid ${getBranchColor(college.Course)}25`,
                                            }}
                                        >
                                            <GraduationCap className="w-3.5 h-3.5" />
                                            {college.Course}
                                        </div>

                                        {/* Details grid */}
                                        <div className="grid grid-cols-3 gap-2.5 mb-3 text-sm">
                                            <div className="bg-gray-50 rounded-lg p-2.5">
                                                <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">Fees</div>
                                                <div className="font-bold text-gray-900 text-sm">₹{college.Fees}</div>
                                            </div>
                                            <div className="bg-gray-50 rounded-lg p-2.5">
                                                <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">Duration</div>
                                                <div className="font-bold text-gray-900 text-sm">{college.Duration}</div>
                                            </div>
                                            <div className="rounded-lg p-2.5" style={{ background: '#F0FDF4' }}>
                                                <div className="text-[10px] font-medium uppercase tracking-wide mb-0.5" style={{ color: '#16A34A' }}>Avg Package</div>
                                                <div className="font-bold text-sm" style={{ color: '#15803D' }}>
                                                    {college.Average_Package || "N/A"}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Extra info */}
                                        <div className="space-y-1.5 text-sm text-gray-600 mb-3">
                                            <div className="flex items-start gap-2">
                                                <BookOpen className="w-3.5 h-3.5 mt-0.5 text-gray-400 shrink-0" />
                                                <span><strong className="text-gray-700">Exam:</strong> {college.Mode_of_Examination}</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <GraduationCap className="w-3.5 h-3.5 mt-0.5 text-gray-400 shrink-0" />
                                                <span><strong className="text-gray-700">Cutoff:</strong> {college.Cutoff_Criteria}</span>
                                            </div>
                                        </div>

                                        {/* Footer */}
                                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                            <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                <Calendar className="w-3.5 h-3.5" />
                                                <span>Apply by: <strong className="text-gray-600">{college.Last_Date_to_Apply}</strong></span>
                                            </div>
                                            <a
                                                href={college.URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                                                style={{ color: '#C0392B' }}
                                            >
                                                Apply Now <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {!loading && pages > 1 && (
                        <div className="flex justify-center items-center gap-4 mt-10 pt-8 border-t">
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page <= 1}
                                className="px-5 py-2.5 rounded-md text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-white border border-gray-200 hover:bg-gray-50 text-gray-800"
                            >
                                Previous
                            </button>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: Math.min(pages, 5) }, (_, i) => {
                                    const pageNum = i + 1;
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => setPage(pageNum)}
                                            className="w-9 h-9 rounded-md text-sm font-semibold transition-all"
                                            style={{
                                                background: page === pageNum ? '#C0392B' : 'transparent',
                                                color: page === pageNum ? 'white' : '#6B7280',
                                            }}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                                {pages > 5 && <span className="text-gray-400 px-2">...</span>}
                            </div>
                            <button
                                onClick={() => setPage(p => Math.min(pages, p + 1))}
                                disabled={page >= pages}
                                className="px-5 py-2.5 rounded-md text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-white border border-gray-200 hover:bg-gray-50 text-gray-800"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function CollegesPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-gray-200 border-t-[#C0392B] rounded-full animate-spin" />
            </div>
        }>
            <CollegesContent />
        </Suspense>
    );
}

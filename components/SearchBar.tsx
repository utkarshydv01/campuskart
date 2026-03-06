"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles, MapPin, GraduationCap, Loader2, X } from "lucide-react";

interface CollegeEntry {
    Name: string;
    Location: string;
    Course: string;
    Fees: string;
    Average_Package?: string;
    logo_url?: string;
    campus_image?: string;
    nirf_rank?: number | string;
}

interface SearchBarProps {
    variant?: "hero" | "compact";
}

export function SearchBar({ variant = "hero" }: SearchBarProps) {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState<CollegeEntry[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [isAI, setIsAI] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceRef = useRef<NodeJS.Timeout | null>(null);

    // Click outside to close
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const fetchSuggestions = useCallback(async (q: string) => {
        if (q.trim().length < 2) {
            setSuggestions([]);
            setShowDropdown(false);
            return;
        }

        setIsLoading(true);
        try {
            const res = await fetch(`/api/ai-search?q=${encodeURIComponent(q)}`);
            const data = await res.json();
            setSuggestions(data.suggestions || []);
            setIsAI(data.source === "ai");
            setShowDropdown(data.suggestions?.length > 0);
            setActiveIndex(-1);
        } catch {
            setSuggestions([]);
            setShowDropdown(false);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleInputChange = (val: string) => {
        setQuery(val);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 400);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowDropdown(false);
        if (activeIndex >= 0 && suggestions[activeIndex]) {
            router.push(`/colleges?q=${encodeURIComponent(suggestions[activeIndex].Name)}`);
        } else if (query.trim()) {
            router.push(`/colleges?q=${encodeURIComponent(query.trim())}`);
        }
    };

    const handleSelect = (college: CollegeEntry) => {
        setQuery(college.Name);
        setShowDropdown(false);
        router.push(`/colleges?q=${encodeURIComponent(college.Name)}`);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!showDropdown || suggestions.length === 0) return;

        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
        } else if (e.key === "Escape") {
            setShowDropdown(false);
            setActiveIndex(-1);
        }
    };

    const isHero = variant === "hero";

    return (
        <div ref={containerRef} className="relative w-full">
            <form onSubmit={handleSubmit} className="relative">
                <div
                    className={`flex bg-white overflow-hidden shadow-2xl transition-all ${isHero ? "rounded-xl" : "rounded-lg"
                        } ${showDropdown ? "rounded-b-none" : ""}`}
                    style={{
                        border: showDropdown ? "2px solid rgba(192,57,43,0.3)" : "2px solid transparent",
                        borderBottom: showDropdown ? "1px solid #F3F4F6" : undefined,
                    }}
                >
                    <div className={`flex-1 flex items-center gap-3 ${isHero ? "px-5 py-4" : "px-4 py-3"}`}>
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 text-[#C0392B] shrink-0 animate-spin" />
                        ) : (
                            <Search className="w-5 h-5 text-gray-400 shrink-0" />
                        )}
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => handleInputChange(e.target.value)}
                            onKeyDown={handleKeyDown}
                            onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
                            placeholder="Ask AI — e.g. 'best CS colleges under 12 lakhs'..."
                            className={`w-full bg-transparent border-none outline-none text-gray-800 placeholder:text-gray-400 ${isHero ? "text-base" : "text-sm"
                                }`}
                            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                            autoComplete="off"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => {
                                    setQuery("");
                                    setSuggestions([]);
                                    setShowDropdown(false);
                                    inputRef.current?.focus();
                                }}
                                className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                    <button
                        type="submit"
                        className={`font-semibold text-white text-sm transition-all hover:opacity-90 flex items-center gap-2 ${isHero ? "px-8 py-4" : "px-6 py-3"
                            }`}
                        style={{
                            background: "linear-gradient(135deg, #C0392B, #E74C3C)",
                            fontFamily: "'Source Sans 3', sans-serif",
                        }}
                    >
                        <Sparkles className="w-4 h-4" />
                        Search
                    </button>
                </div>
            </form>

            {/* AI Suggestions Dropdown */}
            {showDropdown && suggestions.length > 0 && (
                <div
                    className="absolute left-0 right-0 z-50 bg-white shadow-2xl overflow-hidden animate-fade-in"
                    style={{
                        border: "2px solid rgba(192,57,43,0.3)",
                        borderTop: "none",
                        borderRadius: "0 0 12px 12px",
                    }}
                >
                    {/* AI Badge */}
                    <div className="px-4 py-2 flex items-center gap-2 border-b border-gray-100">
                        <Sparkles className="w-3.5 h-3.5" style={{ color: "#C0392B" }} />
                        <span
                            className="text-xs font-semibold"
                            style={{ color: "#C0392B", fontFamily: "'Source Sans 3', sans-serif" }}
                        >
                            {isAI ? "AI-Powered Results" : "Search Results"}
                        </span>
                        <span className="text-xs text-gray-400 ml-auto">
                            {suggestions.length} suggestion{suggestions.length !== 1 ? "s" : ""}
                        </span>
                    </div>

                    {/* Results */}
                    <div className="max-h-[320px] overflow-y-auto">
                        {suggestions.map((college, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => handleSelect(college)}
                                onMouseEnter={() => setActiveIndex(idx)}
                                className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-all ${activeIndex === idx ? "bg-red-50/60" : "hover:bg-gray-50"
                                    }`}
                                style={{
                                    borderLeft: activeIndex === idx ? "3px solid #C0392B" : "3px solid transparent",
                                }}
                            >
                                <div
                                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                                    style={{
                                        background: activeIndex === idx ? "rgba(192,57,43,0.1)" : "#F9FAFB",
                                    }}
                                >
                                    <GraduationCap
                                        className="w-4 h-4"
                                        style={{ color: activeIndex === idx ? "#C0392B" : "#9CA3AF" }}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p
                                        className="font-semibold text-sm truncate"
                                        style={{
                                            color: activeIndex === idx ? "#C0392B" : "#0A1628",
                                            fontFamily: "'Source Sans 3', sans-serif",
                                        }}
                                    >
                                        {college.Name}
                                    </p>
                                    <div className="flex items-center gap-3 mt-0.5">
                                        <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <MapPin className="w-3 h-3" /> {college.Location}
                                        </span>
                                        <span className="text-xs text-gray-400">•</span>
                                        <span className="text-xs text-gray-500">{college.Course}</span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-xs font-medium" style={{ color: "#2563EB" }}>
                                            ₹{college.Fees}
                                        </span>
                                        {college.Average_Package && (
                                            <>
                                                <span className="text-xs text-gray-300">|</span>
                                                <span className="text-xs font-medium" style={{ color: "#15803D" }}>
                                                    📦 {college.Average_Package}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Footer hint */}
                    <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-[10px] text-gray-400" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                            ↑↓ Navigate · Enter Select · Esc Close
                        </span>
                        <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            Powered by <span className="font-semibold" style={{ color: "#C0392B" }}>Gemini AI</span>
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}

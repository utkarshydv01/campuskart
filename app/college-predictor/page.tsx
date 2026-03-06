"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search, GraduationCap, MapPin, TrendingUp, IndianRupee,
  ChevronRight, Loader2, BookOpen, Award, BarChart3, ArrowRight,
  Bookmark, GitCompare, Star, Mail, User, Phone, X, Check, ChevronDown
} from "lucide-react";

interface CutoffResult {
  _id: string;
  college_name: string;
  short_name: string;
  branch: string;
  category: string;
  opening_rank: number;
  closing_rank: number;
  state: string;
  nirf_rank?: number;
  average_package?: string;
  fees?: string;
  placement_percentage?: number;
}

interface Filters {
  branches: string[];
  states: string[];
  categories: string[];
}

export default function CollegePredictorPage() {
  // Form state
  const [rank, setRank] = useState("");
  const [category, setCategory] = useState("General");
  const [branch, setBranch] = useState("All");
  const [state, setState] = useState("All");
  const [homeState, setHomeState] = useState("");
  const [gender, setGender] = useState("");

  // UI state
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CutoffResult[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFilters] = useState<Filters>({ branches: [], states: [], categories: [] });
  const [compareList, setCompareList] = useState<string[]>([]);

  // Save modal state
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveName, setSaveName] = useState("");
  const [saveEmail, setSaveEmail] = useState("");
  const [savePhone, setSavePhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Fetch filters on mount
  useEffect(() => {
    fetch("/api/predict-colleges/filters")
      .then((r) => r.json())
      .then((data) => setFilters(data))
      .catch(console.error);
  }, []);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rank) return;

    setLoading(true);
    setHasSearched(true);
    setResults([]);

    try {
      const res = await fetch("/api/predict-colleges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rank, category, branch, state, homeState, gender }),
      });
      const data = await res.json();
      setResults(data.colleges || []);
      setTotalMatches(data.totalMatches || 0);
    } catch (err) {
      console.error("Prediction failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!saveName || !saveEmail) return;
    setSaving(true);

    try {
      await fetch("/api/predict-colleges/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: saveName,
          email: saveEmail,
          phone: savePhone,
          rank,
          category,
          branch,
          state,
          homeState,
          gender,
          predicted_colleges: results.map((r) => ({
            college_name: r.college_name,
            branch: r.branch,
            closing_rank: r.closing_rank,
            nirf_rank: r.nirf_rank,
            fees: r.fees,
            average_package: r.average_package,
          })),
        }),
      });
      setSaved(true);
      setTimeout(() => {
        setShowSaveModal(false);
        setSaved(false);
      }, 2000);
    } catch (err) {
      console.error("Save failed:", err);
    } finally {
      setSaving(false);
    }
  };

  const toggleCompare = (id: string) => {
    setCompareList((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const tierColor = (nirf?: number) => {
    if (!nirf) return { bg: "#6B728020", text: "#6B7280", label: "Unranked" };
    if (nirf <= 10) return { bg: "#EAB30820", text: "#B45309", label: "Elite" };
    if (nirf <= 25) return { bg: "#10B98120", text: "#059669", label: "Premier" };
    if (nirf <= 50) return { bg: "#3B82F620", text: "#2563EB", label: "Top-50" };
    return { bg: "#8B5CF620", text: "#7C3AED", label: "Ranked" };
  };

  return (
    <div className="min-h-screen" style={{ background: "#F8F9FA" }}>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-4">
        <div className="flex items-center text-sm text-gray-500">
          <Link href="/" className="hover:text-[#C0392B] transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 mx-2 text-gray-300" />
          <span className="text-gray-900 font-medium">JEE College Predictor</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
              style={{ background: "rgba(192,57,43,0.08)", color: "#C0392B", border: "1px solid rgba(192,57,43,0.15)" }}>
              <Award className="w-3.5 h-3.5" /> AI-Powered Predictions
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}>
              JEE College Predictor <span className="italic" style={{ color: "#C0392B" }}>2025</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Enter your JEE rank and preferences to discover which IITs, NITs, and IIITs you can get into based on real JoSAA counselling data.
            </p>
          </div>
        </div>
      </section>

      {/* Predictor Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <form
          onSubmit={handlePredict}
          className="uni-card p-6 md:p-8 shadow-lg"
          style={{ borderTop: "3px solid #C0392B" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* JEE Rank */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> JEE Main Rank *
              </label>
              <input
                type="number"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                placeholder="e.g. 5000"
                required
                min={1}
                className="input-base"
              />
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Category *
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-base appearance-none cursor-pointer pr-10"
                >
                  {["General", "OBC", "SC", "ST", "EWS"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Branch */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" /> Preferred Branch
              </label>
              <div className="relative">
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="input-base appearance-none cursor-pointer pr-10"
                >
                  <option value="All">All Branches</option>
                  {filters.branches.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* State */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Preferred State
              </label>
              <div className="relative">
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="input-base appearance-none cursor-pointer pr-10"
                >
                  <option value="All">All States</option>
                  {filters.states.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Home State */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Home State
              </label>
              <input
                type="text"
                value={homeState}
                onChange={(e) => setHomeState(e.target.value)}
                placeholder="e.g. Maharashtra"
                className="input-base"
              />
            </div>

            {/* Gender */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Gender (optional)
              </label>
              <div className="relative">
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="input-base appearance-none cursor-pointer pr-10"
                >
                  <option value="">Prefer not to say</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            <button
              type="submit"
              disabled={loading || !rank}
              className="btn-primary flex items-center gap-2 px-8 py-3.5 text-base disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing...</>
              ) : (
                <><Search className="w-5 h-5" /> Predict My Colleges</>
              )}
            </button>
            <p className="text-xs text-gray-400">Based on JoSAA 2024 Round 6 cutoff data</p>
          </div>
        </form>
      </section>

      {/* Loading State */}
      {loading && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative w-20 h-20 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
              <div className="absolute inset-0 rounded-full border-4 border-t-[#C0392B] animate-spin" />
              <GraduationCap className="absolute inset-0 m-auto w-8 h-8 text-[#C0392B]" />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}>
              Analyzing Your Profile
            </h3>
            <p className="text-gray-500">Matching your rank against 1300+ cutoff entries...</p>
          </div>
        </section>
      )}

      {/* Results */}
      {!loading && hasSearched && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {/* Results header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}>
                {results.length > 0 ? "Your Predicted Colleges" : "No Matches Found"}
              </h2>
              {results.length > 0 && (
                <p className="text-gray-500 mt-1">
                  Showing <span className="font-bold text-gray-900">{results.length}</span> of{" "}
                  <span className="font-bold" style={{ color: "#C0392B" }}>{totalMatches}</span> matching colleges for Rank{" "}
                  <span className="font-bold text-gray-900">{rank}</span> ({category})
                </p>
              )}
            </div>
            <div className="flex gap-3">
              {results.length > 0 && (
                <button
                  onClick={() => setShowSaveModal(true)}
                  className="btn-accent-outline flex items-center gap-2 text-sm"
                >
                  <Bookmark className="w-4 h-4" /> Save Predictions
                </button>
              )}
              {compareList.length >= 2 && (
                <Link
                  href={`/compare?ids=${compareList.join(",")}`}
                  className="btn-primary flex items-center gap-2 text-sm"
                >
                  <GitCompare className="w-4 h-4" /> Compare ({compareList.length})
                </Link>
              )}
            </div>
          </div>

          {results.length === 0 ? (
            <div className="uni-card p-16 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 bg-gray-50">
                <Search className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}>
                No Colleges Found
              </h3>
              <p className="text-gray-500 max-w-md">
                Try increasing your rank number, selecting a different category, or removing the branch/state filter to see more options.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {results.map((college, idx) => {
                const tier = tierColor(college.nirf_rank);
                const isCompared = compareList.includes(college._id);
                return (
                  <div
                    key={college._id}
                    className="uni-card overflow-hidden animate-fade-in opacity-0 group"
                    style={{ animationDelay: `${idx * 40}ms` }}
                  >
                    {/* Top color bar */}
                    <div className="h-1.5" style={{ background: tier.text }} />

                    <div className="p-5">
                      {/* Header row */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          {/* College icon */}
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-sm"
                            style={{ background: tier.text }}
                          >
                            {college.short_name.slice(0, 3)}
                          </div>
                          <div className="min-w-0">
                            <h3
                              className="text-lg font-bold line-clamp-1 group-hover:text-[#C0392B] transition-colors"
                              style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}
                            >
                              {college.college_name}
                            </h3>
                            <div className="flex items-center gap-1.5 text-sm text-gray-500">
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              {college.state}
                            </div>
                          </div>
                        </div>
                        {/* Rank badge */}
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span
                            className="text-[10px] font-bold uppercase tracking-wider px-2   py-0.5 rounded"
                            style={{ background: tier.bg, color: tier.text }}
                          >
                            {tier.label}
                          </span>
                          {college.nirf_rank && (
                            <span className="text-xs text-gray-400 font-medium">NIRF #{college.nirf_rank}</span>
                          )}
                        </div>
                      </div>

                      {/* Branch */}
                      <div
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md mb-3"
                        style={{
                          background: "rgba(37,99,235,0.06)",
                          color: "#2563EB",
                          border: "1px solid rgba(37,99,235,0.15)",
                        }}
                      >
                        <GraduationCap className="w-3.5 h-3.5" />
                        {college.branch}
                      </div>

                      {/* Stats grid */}
                      <div className="grid grid-cols-4 gap-2 mb-3">
                        <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">Opening</div>
                          <div className="font-bold text-gray-900 text-sm">{college.opening_rank.toLocaleString()}</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">Closing</div>
                          <div className="font-bold text-gray-900 text-sm">{college.closing_rank.toLocaleString()}</div>
                        </div>
                        <div className="rounded-lg p-2.5 text-center" style={{ background: "#F0FDF4" }}>
                          <div className="text-[10px] font-medium uppercase tracking-wide mb-0.5" style={{ color: "#16A34A" }}>Package</div>
                          <div className="font-bold text-sm" style={{ color: "#15803D" }}>
                            {college.average_package || "N/A"}
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">Fees</div>
                          <div className="font-bold text-gray-900 text-sm">{college.fees || "N/A"}</div>
                        </div>
                      </div>

                      {/* Placement bar */}
                      {college.placement_percentage && (
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-gray-400 font-medium">Placement Rate</span>
                            <span className="font-bold" style={{ color: "#059669" }}>{college.placement_percentage}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${college.placement_percentage}%`,
                                background: "linear-gradient(90deg, #059669, #10B981)",
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                        <button
                          onClick={() => toggleCompare(college._id)}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all border ${
                            isCompared
                              ? "bg-[#C0392B] text-white border-[#C0392B]"
                              : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {isCompared ? <Check className="w-3.5 h-3.5" /> : <GitCompare className="w-3.5 h-3.5" />}
                          {isCompared ? "Added" : "Compare"}
                        </button>
                        <button
                          onClick={() => setShowSaveModal(true)}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold bg-white text-gray-600 border border-gray-200 hover:border-gray-300 transition-all"
                        >
                          <Bookmark className="w-3.5 h-3.5" /> Shortlist
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Save Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="uni-card w-full max-w-md p-8 relative animate-fade-in">
            <button
              onClick={() => setShowSaveModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {saved ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: "#F0FDF4" }}>
                  <Check className="w-8 h-8" style={{ color: "#16A34A" }} />
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Saved Successfully!</h3>
                <p className="text-gray-500 text-sm">Your predictions have been saved. We&apos;ll send updates to your email.</p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}>
                  Save Your Predictions
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Enter your details to save {results.length} predicted colleges.
                </p>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" /> Full Name *
                    </label>
                    <input
                      type="text"
                      value={saveName}
                      onChange={(e) => setSaveName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="input-base"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" /> Email Address *
                    </label>
                    <input
                      type="email"
                      value={saveEmail}
                      onChange={(e) => setSaveEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="input-base"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" /> Phone (optional)
                    </label>
                    <input
                      type="tel"
                      value={savePhone}
                      onChange={(e) => setSavePhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="input-base"
                    />
                  </div>

                  <button
                    onClick={handleSave}
                    disabled={saving || !saveName || !saveEmail}
                    className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Bookmark className="w-5 h-5" />}
                    {saving ? "Saving..." : "Save My Predictions"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* How It Works - below results */}
      {!hasSearched && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}>
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, step: "01", title: "Enter Your Rank", desc: "Input your JEE Main rank along with category, preferred branch and state." },
              { icon: BarChart3, step: "02", title: "AI Analyzes Data", desc: "Our engine matches your rank against 1300+ JoSAA counselling cutoff entries." },
              { icon: GraduationCap, step: "03", title: "Get Predictions", desc: "Receive a personalized list of colleges ranked by NIRF rating and placements." },
            ].map((item, i) => (
              <div key={i} className="uni-card p-8 text-center group hover:shadow-lg transition-shadow">
                <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110"
                  style={{ background: "rgba(192,57,43,0.08)" }}>
                  <item.icon className="w-7 h-7" style={{ color: "#C0392B" }} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: "#C0392B" }}>{item.step}</span>
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#0A1628" }}>{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

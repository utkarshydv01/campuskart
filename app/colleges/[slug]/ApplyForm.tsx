"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export default function ApplyForm({ collegeId, courses }: { collegeId: string, courses: any[] }) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess(false);

        const formData = new FormData(e.currentTarget);
        const data = {
            collegeId,
            studentName: formData.get("studentName"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            courseInterested: formData.get("courseInterested"),
        };

        try {
            const res = await fetch("/api/leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to submit");
            }

            setSuccess(true);
            (e.target as HTMLFormElement).reset();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (success) {
        return (
            <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6 text-center animate-fade-in">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-secondary mb-2">Thank You!</h3>
                <p className="text-foreground/70 text-sm mb-6">Your application has been received successfully. Our expert counselors will contact you shortly.</p>
                <button
                    onClick={() => setSuccess(false)}
                    className="text-sm font-medium text-primary hover:text-primary-hover transition-colors underline-offset-4 hover:underline"
                >
                    Submit another application
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
                <label htmlFor="studentName" className="text-sm font-medium text-foreground">Full Name</label>
                <input type="text" id="studentName" name="studentName" required className="input-base" placeholder="Enter your full name" />
            </div>

            <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
                <input type="email" id="email" name="email" required className="input-base" placeholder="you@example.com" />
            </div>

            <div className="space-y-1.5">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">Mobile Number</label>
                <input type="tel" id="phone" name="phone" required className="input-base" placeholder="+91 98765 43210" />
            </div>

            <div className="space-y-1.5 flex flex-col">
                <label htmlFor="courseInterested" className="text-sm font-medium text-foreground">Interested Course</label>
                <div className="relative">
                    <select id="courseInterested" name="courseInterested" required className="input-base appearance-none bg-transparent w-full">
                        <option value="" className="bg-surface text-foreground">Select a course</option>
                        {courses && courses.length > 0 ? (
                            courses.map((c, i) => (
                                <option key={i} value={c.name} className="bg-surface text-foreground">{c.name}</option>
                            ))
                        ) : (
                            <>
                                <option value="B.Tech" className="bg-surface text-foreground">B.Tech</option>
                                <option value="MBA" className="bg-surface text-foreground">MBA</option>
                                <option value="B.Sc" className="bg-surface text-foreground">B.Sc</option>
                                <option value="Other" className="bg-surface text-foreground">Other</option>
                            </>
                        )}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-foreground/50">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
            </div>

            {error && (
                <div className="p-3 bg-danger/10 border border-danger/20 text-danger text-sm rounded-lg animate-fade-in">
                    {error}
                </div>
            )}

            <button
                type="submit"
                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base mt-2"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                    </>
                ) : (
                    <>
                        Complete Application <Send className="w-4 h-4" />
                    </>
                )}
            </button>
        </form>
    );
}

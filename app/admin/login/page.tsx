"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Lock, Mail, Loader2, Sparkles, Brain } from "lucide-react";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (res?.error) {
                setError("Invalid email or password. Please try again.");
            } else {
                router.push("/admin");
                router.refresh();
            }
        } catch (err: unknown) {
            const safeMessage =
                err instanceof Error ? err.message : String(err);
            setError(safeMessage || "Unexpected error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 animate-fade-in relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]" />
            </div>
            <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

            <div className="relative z-10 w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4 animate-pulse-glow">
                        <Image
                            src="/elite-education-logo.png"
                            alt="Elite Education Logo"
                            width={80}
                            height={80}
                            className="rounded-2xl"
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                    <h1 className="text-2xl font-black tracking-tight">
                        Elite <span className="text-gradient">Education</span>
                    </h1>
                </div>

                {/* Card */}
                <div className="glass-panel p-8 border border-violet-500/15">
                    {/* Top gradient line */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-violet-500 to-transparent rounded-t-xl" />

                    <div className="mb-8">
                        <div className="badge-ai inline-flex mb-3">
                            <Lock className="w-3.5 h-3.5" />
                            Admin Access
                        </div>
                        <h2 className="text-2xl font-black tracking-tight">Sign In</h2>
                        <p className="text-muted text-sm mt-1">Access your admin dashboard securely</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl text-sm text-red-300 animate-fade-in"
                            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="text-xs font-semibold text-muted uppercase tracking-wider">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400/60" />
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-base pl-10 py-3"
                                    placeholder="admin@eliteeducation.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="password" className="text-xs font-semibold text-muted uppercase tracking-wider">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400/60" />
                                <input
                                    type="password"
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-base pl-10 py-3"
                                    placeholder="••••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-ai w-full py-3.5 flex items-center justify-center gap-2 text-base font-bold mt-6"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Authenticating...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" />
                                    Sign In to Dashboard
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 pt-6 text-center" style={{ borderTop: '1px solid rgba(124,58,237,0.1)' }}>
                        <p className="text-xs text-muted/50 flex items-center justify-center gap-1.5">
                            <Brain className="w-3 h-3 text-violet-400/50" />
                            Protected by enterprise-grade credential authentication
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

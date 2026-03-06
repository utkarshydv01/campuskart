"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, X, ArrowRight, Sparkles } from "lucide-react";

export function JeePredictorPopup() {
    const [isOpen, setIsOpen] = useState(true);

    if (!isOpen) return null;

    return (
        <div className="animate-fade-in mt-4">
            <div
                className="relative rounded-xl p-4 pr-10 flex items-center gap-4 shadow-lg border backdrop-blur-sm"
                style={{
                    background: "linear-gradient(135deg, rgba(10,22,40,0.95) 0%, rgba(26,39,68,0.95) 100%)",
                    borderColor: "rgba(212,168,83,0.3)",
                }}
            >
                {/* Close button */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
                >
                    <X className="w-3.5 h-3.5" />
                </button>

                {/* Icon */}
                <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(212,168,83,0.15)", border: "1px solid rgba(212,168,83,0.3)" }}
                >
                    <GraduationCap className="w-5 h-5" style={{ color: "#D4A853" }} />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                        <Sparkles className="w-3 h-3" style={{ color: "#D4A853" }} />
                        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#D4A853" }}>
                            AI-Powered
                        </span>
                    </div>
                    <p className="text-white text-sm font-semibold leading-snug">
                        Know your JEE rank? Predict which IITs & NITs you can get into!
                    </p>
                </div>

                {/* CTA */}
                <Link
                    href="/college-predictor"
                    className="shrink-0 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all hover:scale-105"
                    style={{ background: "#C0392B", color: "white" }}
                >
                    Predict Now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
            </div>
        </div>
    );
}

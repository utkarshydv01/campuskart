"use client";

import { useState } from "react";
import { GraduationCap } from "lucide-react";

const gradients = [
    "linear-gradient(135deg, #1a1a2e 0%, #e94560 100%)",
    "linear-gradient(135deg, #16213e 0%, #f38181 100%)",
    "linear-gradient(135deg, #0f3460 0%, #3a86ff 100%)",
    "linear-gradient(135deg, #2c3e50 0%, #e07c24 100%)",
    "linear-gradient(135deg, #1b1b3a 0%, #7c3aed 100%)",
    "linear-gradient(135deg, #0d1b2a 0%, #059669 100%)",
];

interface CollegeCardBannerProps {
    campusImage?: string;
    logoUrl?: string;
    name: string;
    location: string;
    index: number;
    courseBadge?: string;
    height?: string;
}

export default function CollegeCardBanner({
    campusImage,
    logoUrl,
    name,
    location,
    index,
    courseBadge,
    height = "h-48",
}: CollegeCardBannerProps) {
    const initials = name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("");

    const [imgFailed, setImgFailed] = useState(false);
    const [logoFailed, setLogoFailed] = useState(false);

    const showImage = campusImage && !imgFailed;

    return (
        <div className={`relative ${height} overflow-hidden`}>
            {/* Gradient background (always present) */}
            <div
                className="absolute inset-0"
                style={{ background: gradients[index % gradients.length] }}
            />

            {/* College name watermark on gradient (visible when no image) */}
            {!showImage && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-[1] px-4">
                    <GraduationCap className="w-10 h-10 text-white/20 mb-2" />
                    <div
                        className="text-white/30 text-center text-sm font-bold leading-tight max-w-[200px]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        {name}
                    </div>
                </div>
            )}

            {/* Campus photo */}
            {campusImage && !imgFailed && (
                <img
                    src={campusImage}
                    alt={`${name} campus`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                />
            )}

            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-[2]" />

            {/* Logo badge — bottom left */}
            <div className="absolute bottom-3 left-3 w-10 h-10 rounded-lg overflow-hidden bg-white shadow-md flex items-center justify-center z-10">
                {logoUrl && !logoFailed ? (
                    <img
                        src={logoUrl}
                        alt={`${name} logo`}
                        className="w-8 h-8 object-contain"
                        loading="lazy"
                        onError={() => setLogoFailed(true)}
                    />
                ) : (
                    <span
                        className="text-[10px] font-bold"
                        style={{ color: "#0A1628" }}
                    >
                        {initials}
                    </span>
                )}
            </div>

            {/* Location label — bottom right */}
            <div className="absolute bottom-3 right-3 text-white/90 text-[10px] font-semibold tracking-wider uppercase bg-black/40 backdrop-blur-sm px-2 py-1 rounded z-10">
                {location}
            </div>

            {/* Course badge — top right */}
            {courseBadge && (
                <span
                    className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded z-10"
                    style={{
                        background: "rgba(255,255,255,0.95)",
                        color: "#C0392B",
                    }}
                >
                    {courseBadge}
                </span>
            )}
        </div>
    );
}

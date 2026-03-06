"use client";

interface CollegeLogoProps {
    url: string;
    name: string;
    className?: string;
}

export default function CollegeLogo({ url, name, className = "" }: CollegeLogoProps) {
    let domain = "";
    try {
        domain = new URL(url).hostname.replace("www.", "");
    } catch {
        domain = "";
    }

    const initials = name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("");

    return (
        <div className={`relative shrink-0 ${className}`}>
            {domain ? (
                <img
                    src={`https://logo.clearbit.com/${domain}`}
                    alt={`${name} logo`}
                    className="w-10 h-10 rounded-lg object-contain"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                        if (fallback) fallback.style.display = "flex";
                    }}
                />
            ) : null}
            <div
                className={`w-10 h-10 rounded-lg items-center justify-center text-xs font-bold ${domain ? "hidden" : "flex"}`}
                style={{ background: "#0A1628", color: "#D4A853" }}
            >
                {initials}
            </div>
        </div>
    );
}

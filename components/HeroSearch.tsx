"use client";

import { SearchBar } from "./SearchBar";

export function HeroSearch() {
    return (
        <div className="max-w-2xl mx-auto animate-fade-in opacity-0 delay-300 mb-6">
            <SearchBar variant="hero" />
        </div>
    );
}

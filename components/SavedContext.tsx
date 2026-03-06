"use client";

import { createContext, useContext, useEffect, useState } from "react";

type SavedContextType = {
    savedIds: string[];
    toggleSaved: (id: string) => void;
    isSaved: (id: string) => boolean;
};

const SavedContext = createContext<SavedContextType | undefined>(undefined);

export function SavedProvider({ children }: { children: React.ReactNode }) {
    const [savedIds, setSavedIds] = useState<string[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem("savedColleges");
        if (stored) {
            try {
                setSavedIds(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse saved colleges", e);
            }
        }
    }, []);

    const toggleSaved = (id: string) => {
        setSavedIds((prev) => {
            let next;
            if (prev.includes(id)) {
                next = prev.filter((item) => item !== id);
            } else {
                next = [...prev, id];
            }
            localStorage.setItem("savedColleges", JSON.stringify(next));
            return next;
        });
    };

    const isSaved = (id: string) => savedIds.includes(id);

    return (
        <SavedContext.Provider value={{ savedIds, toggleSaved, isSaved }}>
            {children}
        </SavedContext.Provider>
    );
}

export function useSaved() {
    const context = useContext(SavedContext);
    if (context === undefined) {
        throw new Error("useSaved must be used within a SavedProvider");
    }
    return context;
}

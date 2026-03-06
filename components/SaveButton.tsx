"use client";

import { useSaved } from "@/components/SavedContext";
import styles from "@/app/colleges/page.module.css";

export function SaveButton({ collegeId }: { collegeId: string }) {
    const { isSaved, toggleSaved } = useSaved();
    const saved = isSaved(collegeId);

    return (
        <button
            onClick={(e) => {
                e.preventDefault();
                toggleSaved(collegeId);
            }}
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
                borderRadius: "var(--radius-full)",
                border: `1px solid ${saved ? "var(--primary)" : "var(--border)"}`,
                background: saved ? "rgba(79, 70, 229, 0.1)" : "var(--surface)",
                color: saved ? "var(--primary)" : "var(--text-secondary)",
                fontWeight: 500,
                fontSize: "0.875rem",
                cursor: "pointer",
                transition: "all var(--transition-fast)",
                marginTop: "1rem"
            }}
        >
            <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill={saved ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
            {saved ? "Saved" : "Save"}
        </button>
    );
}

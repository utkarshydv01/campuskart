"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
    role: "user" | "assistant";
    content: string;
}

const SUGGESTIONS = [
    "Top Engineering Colleges",
    "JEE Cutoff 2025",
    "Scholarship kaise milegi?",
    "MBBS Admission",
    "Study Abroad",
];

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const sendMessage = async (text: string) => {
        if (!text.trim() || loading) return;

        const userMsg: Message = { role: "user", content: text.trim() };
        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: newMessages }),
            });
            const data = await res.json();
            if (data.reply) {
                setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        content: data.error
                            ? `Sorry, there was an error: ${data.error}`
                            : "Sorry, I couldn't process that. Please try again.",
                    },
                ]);
            }
        } catch {
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Network error. Please check your connection and try again." },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(input);
    };

    return (
        <>
            {/* Chat window */}
            <div
                style={{
                    position: "fixed",
                    bottom: isOpen ? "96px" : "96px",
                    right: "24px",
                    width: "380px",
                    maxHeight: "560px",
                    zIndex: 9999,
                    borderRadius: "20px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    background: "#161b27",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.15)",
                    transform: isOpen ? "scale(1) translateY(0)" : "scale(0.9) translateY(20px)",
                    opacity: isOpen ? 1 : 0,
                    pointerEvents: isOpen ? "auto" : "none",
                    transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                    transformOrigin: "bottom right",
                }}
            >
                {/* Header */}
                <div
                    style={{
                        padding: "18px 20px",
                        background: "linear-gradient(135deg, #1e2235 0%, #252a3f 100%)",
                        borderBottom: "1px solid rgba(99,102,241,0.15)",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                    }}
                >
                    <img
                        src="/elite-education-logo.png"
                        alt="Elite Education Logo"
                        style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "12px",
                            objectFit: "contain",
                            flexShrink: 0,
                        }}
                    />
                    <div style={{ flex: 1 }}>
                        <div style={{ color: "white", fontWeight: 700, fontSize: "15px", letterSpacing: "-0.01em" }}>
                            Elite Education AI
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "2px" }}>
                            <div
                                style={{
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: "#22c55e",
                                    boxShadow: "0 0 6px rgba(34,197,94,0.5)",
                                }}
                            />
                            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px" }}>Online</span>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "none",
                            color: "rgba(255,255,255,0.5)",
                            cursor: "pointer",
                            borderRadius: "10px",
                            width: "32px",
                            height: "32px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "18px",
                            transition: "all 0.2s",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.12)";
                            e.currentTarget.style.color = "white";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                            e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                        }}
                    >
                        ✕
                    </button>
                </div>

                {/* Messages area */}
                <div
                    ref={scrollRef}
                    style={{
                        flex: 1,
                        overflowY: "auto",
                        padding: "16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                        minHeight: "320px",
                        maxHeight: "380px",
                    }}
                >
                    {/* Welcome message */}
                    {messages.length === 0 && (
                        <div style={{ textAlign: "center", padding: "20px 0" }}>
                            <img src="/elite-education-logo.png" alt="Elite Education Logo" style={{ width: "56px", height: "56px", borderRadius: "14px", objectFit: "contain", margin: "0 auto 12px" }} />
                            <div style={{ color: "white", fontWeight: 700, fontSize: "16px", marginBottom: "6px" }}>
                                Welcome to Elite Education!
                            </div>
                            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "13px", marginBottom: "20px", lineHeight: 1.5 }}>
                                Ask me anything about colleges, exams, scholarships, or career guidance.
                            </div>
                            {/* Suggestion chips */}
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "8px",
                                    justifyContent: "center",
                                }}
                            >
                                {SUGGESTIONS.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => sendMessage(s)}
                                        style={{
                                            background: "rgba(99,102,241,0.12)",
                                            border: "1px solid rgba(99,102,241,0.25)",
                                            color: "#a5b4fc",
                                            padding: "7px 14px",
                                            borderRadius: "20px",
                                            fontSize: "12px",
                                            cursor: "pointer",
                                            transition: "all 0.2s",
                                            fontWeight: 500,
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = "rgba(99,102,241,0.25)";
                                            e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = "rgba(99,102,241,0.12)";
                                            e.currentTarget.style.borderColor = "rgba(99,102,241,0.25)";
                                        }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Chat messages */}
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            style={{
                                display: "flex",
                                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                            }}
                        >
                            <div
                                style={{
                                    maxWidth: "82%",
                                    padding: "10px 14px",
                                    borderRadius:
                                        msg.role === "user"
                                            ? "16px 16px 4px 16px"
                                            : "16px 16px 16px 4px",
                                    background:
                                        msg.role === "user"
                                            ? "linear-gradient(135deg, #6366f1, #7c3aed)"
                                            : "rgba(255,255,255,0.07)",
                                    color: msg.role === "user" ? "white" : "rgba(255,255,255,0.88)",
                                    fontSize: "13.5px",
                                    lineHeight: "1.55",
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word",
                                }}
                            >
                                {msg.content}
                            </div>
                        </div>
                    ))}

                    {/* Typing indicator */}
                    {loading && (
                        <div style={{ display: "flex", justifyContent: "flex-start" }}>
                            <div
                                style={{
                                    padding: "12px 18px",
                                    borderRadius: "16px 16px 16px 4px",
                                    background: "rgba(255,255,255,0.07)",
                                    display: "flex",
                                    gap: "5px",
                                    alignItems: "center",
                                }}
                            >
                                {[0, 1, 2].map((d) => (
                                    <div
                                        key={d}
                                        style={{
                                            width: "7px",
                                            height: "7px",
                                            borderRadius: "50%",
                                            background: "#6366f1",
                                            animation: `chatBounce 1.2s ease-in-out ${d * 0.15}s infinite`,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Input area */}
                <form
                    onSubmit={handleSubmit}
                    style={{
                        padding: "14px 16px",
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                        display: "flex",
                        gap: "8px",
                        background: "#1a1f2e",
                    }}
                >
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about colleges, exams..."
                        disabled={loading}
                        style={{
                            flex: 1,
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            borderRadius: "12px",
                            padding: "10px 14px",
                            color: "white",
                            fontSize: "13.5px",
                            outline: "none",
                            transition: "border-color 0.2s",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                    />
                    <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "12px",
                            border: "none",
                            background:
                                !loading && input.trim()
                                    ? "linear-gradient(135deg, #6366f1, #7c3aed)"
                                    : "rgba(255,255,255,0.06)",
                            color: !loading && input.trim() ? "white" : "rgba(255,255,255,0.3)",
                            cursor: !loading && input.trim() ? "pointer" : "default",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "16px",
                            transition: "all 0.2s",
                            flexShrink: 0,
                        }}
                    >
                        ▲
                    </button>
                </form>
            </div>

            {/* Floating bubble button */}
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                style={{
                    position: "fixed",
                    bottom: "24px",
                    right: "24px",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    border: "none",
                    background: "linear-gradient(135deg, #6366f1, #7c3aed)",
                    color: "white",
                    cursor: "pointer",
                    boxShadow: "0 8px 30px rgba(99,102,241,0.4), 0 0 0 3px rgba(99,102,241,0.15)",
                    zIndex: 9999,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = isOpen ? "rotate(180deg) scale(1.1)" : "scale(1.1)";
                    e.currentTarget.style.boxShadow =
                        "0 12px 40px rgba(99,102,241,0.5), 0 0 0 3px rgba(99,102,241,0.2)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
                    e.currentTarget.style.boxShadow =
                        "0 8px 30px rgba(99,102,241,0.4), 0 0 0 3px rgba(99,102,241,0.15)";
                }}
            >
                {isOpen ? "✕" : "💬"}
            </button>

            {/* Bounce animation keyframes */}
            <style jsx global>{`
                @keyframes chatBounce {
                    0%, 60%, 100% { transform: translateY(0); }
                    30% { transform: translateY(-6px); }
                }
            `}</style>
        </>
    );
}

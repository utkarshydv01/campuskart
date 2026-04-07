"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

export function Navigation() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll);
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const isHome = pathname === "/";
    const navSolid = isScrolled || !isHome;

    const navLinks = [
        { name: "Study", href: "/colleges" },
        { name: "Research", href: "#" },
        { name: "Colleges", href: "/colleges" },
        { name: "Courses", href: "/colleges?category=Engineering" },
        { name: "About", href: "#" },
        { name: "Contact", href: "#" },
    ];

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
            style={{
                background: navSolid ? 'rgba(10, 22, 40, 0.97)' : 'transparent',
                backdropFilter: navSolid ? 'blur(12px)' : 'none',
                borderBottom: navSolid ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <Image
                            src="/elite-education-logo.png"
                            alt="Elite Education Logo"
                            width={44}
                            height={44}
                            className="rounded-lg transition-transform group-hover:scale-105"
                            style={{ objectFit: 'contain' }}
                        />
                        <div className="flex flex-col leading-tight">
                            <span className="font-bold text-lg tracking-tight" style={{
                                fontFamily: "'Playfair Display', serif",
                                color: navSolid ? 'white' : 'white',
                            }}>
                                Elite Education
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="px-4 py-2 text-sm font-medium transition-all duration-300 rounded-md"
                                    style={{
                                        color: isActive
                                            ? (navSolid ? '#E74C3C' : '#E74C3C')
                                            : (navSolid ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.85)'),
                                        background: isActive
                                            ? (navSolid ? 'rgba(192,57,43,0.1)' : 'rgba(255,255,255,0.1)')
                                            : 'transparent',
                                        fontFamily: "'Source Sans 3', sans-serif",
                                        letterSpacing: '0.03em',
                                    }}
                                    onMouseEnter={e => {
                                        if (!isActive) {
                                            (e.target as HTMLElement).style.color = navSolid ? 'white' : 'white';
                                            (e.target as HTMLElement).style.background = navSolid ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.1)';
                                        }
                                    }}
                                    onMouseLeave={e => {
                                        if (!isActive) {
                                            (e.target as HTMLElement).style.color = navSolid ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.85)';
                                            (e.target as HTMLElement).style.background = 'transparent';
                                        }
                                    }}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden lg:flex items-center gap-3">
                        <Link
                            href="/colleges"
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                            style={{
                                color: navSolid ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.8)',
                                border: '1px solid',
                                borderColor: navSolid ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.25)',
                            }}
                        >
                            <Search className="w-4 h-4" />
                        </Link>
                        <a href="https://wa.me/917091531258" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2 px-5">
                            Contact Us
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md transition-colors"
                        style={{ color: navSolid ? 'white' : 'white' }}
                    >
                        {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileOpen && (
                <div className="lg:hidden animate-fade-in" style={{ background: 'rgba(10, 22, 40, 0.98)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <div className="px-4 py-6 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileOpen(false)}
                                className="block px-4 py-3 text-base font-medium rounded-lg transition-colors"
                                style={{
                                    color: pathname === link.href ? '#E74C3C' : 'rgba(255,255,255,0.8)',
                                    background: pathname === link.href ? 'rgba(192,57,43,0.1)' : 'transparent',
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                            <a href="https://wa.me/917091531258" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileOpen(false)} className="btn-primary block text-center w-full">
                                Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

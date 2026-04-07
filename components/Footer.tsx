import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export function Footer() {
    const linkSections = [
        {
            title: "Academics",
            links: [
                { name: "Programs", href: "/colleges" },
                { name: "Research", href: "#" },
                { name: "Admissions", href: "/colleges" },
                { name: "Scholarships", href: "#" },
            ],
        },
        {
            title: "Discover",
            links: [
                { name: "Browse Colleges", href: "/colleges" },
                { name: "Compare", href: "/compare" },
                { name: "Top Rated", href: "/colleges" },
                { name: "Saved", href: "/dashboard" },
            ],
        },
        {
            title: "Resources",
            links: [
                { name: "Career Guidance", href: "#" },
                { name: "Student Stories", href: "#" },
                { name: "Blog", href: "#" },
                { name: "FAQ", href: "#" },
            ],
        },
    ];

    return (
        <footer style={{ background: '#0A1628' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">

                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-5">
                            <Image
                                src="/elite-education-logo.png"
                                alt="Elite Education Logo"
                                width={44}
                                height={44}
                                className="rounded-lg"
                                style={{ objectFit: 'contain' }}
                            />
                            <span className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                                Elite Education
                            </span>
                        </Link>
                        <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                            India's premier platform for discovering, comparing, and applying to
                            top institutions. Empowering students since 2024.
                        </p>
                        <div className="space-y-2.5">
                            <div className="flex items-center gap-2.5 text-white/40 text-sm">
                                <MapPin className="w-4 h-4 shrink-0" />
                                <span>New Delhi, India</span>
                            </div>
                            <a href="mailto:eliteeducation.ed@gmail.com" className="flex items-center gap-2.5 text-white/40 hover:text-white/70 transition-colors text-sm">
                                <Mail className="w-4 h-4 shrink-0" />
                                <span>eliteeducation.ed@gmail.com</span>
                            </a>
                            <a href="https://wa.me/917091531258" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white/40 hover:text-white/70 transition-colors text-sm">
                                <Phone className="w-4 h-4 shrink-0" />
                                <span>+91 70915 31258</span>
                            </a>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {linkSections.map((section) => (
                        <div key={section.title}>
                            <h4 className="text-xs font-bold text-white uppercase tracking-[0.15em] mb-5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                                {section.title}
                            </h4>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/40 hover:text-white transition-colors"
                                            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact Column */}
                    <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-[0.15em] mb-5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                            Contact
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="mailto:eliteeducation.ed@gmail.com"
                                    className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors group"
                                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                                >
                                    <Mail className="w-4 h-4 shrink-0 text-red-400/70 group-hover:text-red-400 transition-colors" />
                                    Gmail
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://wa.me/917091531258"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors group"
                                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                                >
                                    <MessageCircle className="w-4 h-4 shrink-0 text-green-400/70 group-hover:text-green-400 transition-colors" />
                                    WhatsApp
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+917091531258"
                                    className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors group"
                                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                                >
                                    <Phone className="w-4 h-4 shrink-0 text-blue-400/70 group-hover:text-blue-400 transition-colors" />
                                    +91 70915 31258
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="text-xs text-white/30" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                        &copy; {new Date().getFullYear()} Elite Education. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(item => (
                            <Link key={item} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

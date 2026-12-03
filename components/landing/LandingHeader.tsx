"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
    { href: "#features", label: "Features" },
    { href: "#ai", label: "AI" },
    { href: "#extension", label: "Extension" },
    { href: "#about", label: "About" },
];

/** Sticky header that gains a blurred background once the page is scrolled. */
export function LandingHeader() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={cn(
                "sticky top-0 z-40 px-[5%] transition-[background-color,border-color,padding] duration-300 border-b",
                scrolled
                    ? "py-4 bg-[#050816]/80 backdrop-blur-xl border-white/10"
                    : "py-8 bg-transparent border-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <Link href="/" className="text-3xl md:text-4xl font-extrabold text-[#00FFA3] uppercase tracking-tight">
                    Job Tracker
                </Link>
                <nav className="flex items-center gap-6 md:gap-10" aria-label="Main">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="relative text-[#8B92B0] hover:text-[#00FFA3] transition-colors uppercase text-sm after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#00FFA3] after:transition-transform hover:after:scale-x-100 focus-visible:outline-none focus-visible:text-[#00FFA3]"
                        >
                            {link.label}
                        </a>
                    ))}
                    <Link
                        href="/login"
                        className="px-4 py-2 border border-[#00FFA3]/50 text-[#00FFA3] uppercase text-sm font-semibold hover:bg-[#00FFA3] hover:text-[#0A0E27] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FFA3]"
                    >
                        Login
                    </Link>
                </nav>
            </div>
        </header>
    );
}

"use client";

import { useEffect, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";
import { BorderBeam } from "@/components/magicui/border-beam";

type Column = "Applied" | "Interview" | "Offer";

interface Card {
    id: string;
    company: string;
    role: string;
    location: string;
}

const columns: { name: Column; dot: string }[] = [
    { name: "Applied", dot: "bg-[#FFD93D]" },
    { name: "Interview", dot: "bg-sky-400" },
    { name: "Offer", dot: "bg-[#00FFA3]" },
];

// Fictional sample data for the illustration
const staticCards: Record<Column, Card[]> = {
    Applied: [
        { id: "a1", company: "Northwind", role: "Backend Engineer", location: "Berlin" },
        { id: "a2", company: "Globex", role: "Java Developer", location: "Remote" },
    ],
    Interview: [{ id: "i1", company: "Initech", role: "Platform Engineer", location: "Munich" }],
    Offer: [],
};

const movingCard: Card = { id: "hero", company: "Acme Cloud", role: "Full-Stack Developer", location: "Hamburg" };
const path: Column[] = ["Applied", "Interview", "Offer"];

/** Animated miniature of the Kanban board: one card keeps moving Applied → Interview → Offer. */
export function HeroBoardPreview() {
    const reduceMotion = useReducedMotion();
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (reduceMotion) return;
        const timer = setInterval(() => setStep((s) => (s + 1) % path.length), 2200);
        return () => clearInterval(timer);
    }, [reduceMotion]);

    // Reduced motion: show the happy ending, no movement
    const current = reduceMotion ? "Offer" : path[step];

    return (
        <div
            className="relative rounded-2xl border border-white/10 bg-[#0A0E27]/70 backdrop-blur-md p-4 sm:p-5 shadow-2xl shadow-[#00FFA3]/10"
            role="img"
            aria-label="Preview of the Job Tracker Kanban board: an application moving from Applied to Interview to Offer"
        >
            {/* Window chrome */}
            <div className="flex items-center gap-1.5 mb-4" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B]/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD93D]/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00FFA3]/70" />
                <span className="ml-3 text-[10px] uppercase tracking-widest text-[#8B92B0]">job-tracker.in/dashboard</span>
            </div>

            <LayoutGroup>
                <div className="grid grid-cols-3 gap-2 sm:gap-3" aria-hidden="true">
                    {columns.map((col) => {
                        const cards = [...staticCards[col.name]];
                        const hasMoving = current === col.name;
                        return (
                            <div key={col.name} className="rounded-xl bg-white/[0.03] border border-white/5 p-2 sm:p-2.5 min-h-[220px]">
                                <div className="flex items-center justify-between mb-2.5">
                                    <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#E8F0FF]">
                                        <span className={`w-1.5 h-1.5 rounded-full ${col.dot}`} />
                                        {col.name}
                                    </span>
                                    <motion.span
                                        key={cards.length + (hasMoving ? 1 : 0)}
                                        initial={{ scale: 0.6, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-[10px] text-[#8B92B0] tabular-nums"
                                    >
                                        {cards.length + (hasMoving ? 1 : 0)}
                                    </motion.span>
                                </div>
                                <div className="space-y-2">
                                    {hasMoving && (
                                        <motion.div
                                            layoutId="hero-moving-card"
                                            transition={{ type: "spring", stiffness: 260, damping: 28 }}
                                            className="relative rounded-lg p-2 sm:p-2.5 bg-[#00FFA3]/10 border border-[#00FFA3]/50 shadow-lg shadow-[#00FFA3]/20"
                                        >
                                            <MiniCard card={movingCard} highlight />
                                        </motion.div>
                                    )}
                                    {cards.map((card) => (
                                        <motion.div
                                            key={card.id}
                                            layout
                                            className="rounded-lg p-2 sm:p-2.5 bg-white/[0.04] border border-white/10"
                                        >
                                            <MiniCard card={card} />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </LayoutGroup>

            <BorderBeam size={120} duration={8} colorFrom="#00FFA3" colorTo="#FFD93D" borderWidth={1.5} />
        </div>
    );
}

function MiniCard({ card, highlight = false }: { card: Card; highlight?: boolean }) {
    return (
        <>
            <div className={`flex items-center gap-1 text-[11px] sm:text-xs font-semibold ${highlight ? "text-[#00FFA3]" : "text-[#E8F0FF]"}`}>
                <Building2 size={11} className="shrink-0" />
                <span className="truncate">{card.company}</span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-[#8B92B0] truncate mt-0.5">{card.role}</div>
            <div className="hidden sm:flex items-center gap-1 text-[10px] text-[#8B92B0]/80 mt-1">
                <MapPin size={9} className="shrink-0" />
                {card.location}
            </div>
        </>
    );
}

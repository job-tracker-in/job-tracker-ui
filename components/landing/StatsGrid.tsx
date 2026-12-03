"use client";

import { NumberTicker } from "@/components/magicui/number-ticker";
import { RevealGroup, RevealItem } from "@/components/landing/Reveal";

const stats = [
    { value: 5, suffix: "", label: "Status Columns" },
    { value: 100, suffix: "%", label: "Free Forever" },
    { text: "Simple", label: "No Setup Required" },
    { text: "Fast", label: "Instant Updates" },
];

/** Stat tiles; numeric ones count up when they scroll into view. */
export function StatsGrid() {
    return (
        <RevealGroup className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 py-16 px-[5%] max-w-7xl mx-auto">
            {stats.map((stat) => (
                <RevealItem
                    key={stat.label}
                    className="group bg-white/5 border border-white/10 p-8 md:p-10 backdrop-blur-sm hover:bg-white/10 hover:border-[#00FFA3] hover:-translate-y-2 transition-[background-color,border-color,transform] duration-300"
                >
                    <div className="text-5xl md:text-6xl font-extrabold text-[#00FFA3] mb-2 tabular-nums">
                        {"value" in stat ? (
                            <>
                                <NumberTicker value={stat.value!} className="text-[#00FFA3] tracking-normal" />
                                {stat.suffix}
                            </>
                        ) : (
                            stat.text
                        )}
                    </div>
                    <div className="text-[#8B92B0] text-sm uppercase tracking-widest">{stat.label}</div>
                </RevealItem>
            ))}
        </RevealGroup>
    );
}

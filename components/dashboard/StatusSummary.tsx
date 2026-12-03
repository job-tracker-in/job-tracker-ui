"use client";

import { useMemo } from "react";
import { TrendingUp } from "lucide-react";
import { JobApplication } from "@/types/application";
import { STATUS_META, STATUS_ORDER } from "@/lib/status";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";

/** One tile per status plus the response rate (interviews + offers out of everything sent). */
export default function StatusSummary({ applications }: { applications: JobApplication[] }) {
    const counts = useMemo(() => {
        const c = Object.fromEntries(STATUS_ORDER.map((s) => [s, 0])) as Record<string, number>;
        for (const app of applications) c[app.status] = (c[app.status] ?? 0) + 1;
        return c;
    }, [applications]);

    const total = applications.length;
    const responded = counts.INTERVIEW + counts.OFFER;
    const responseRate = total ? Math.round((responded / total) * 100) : 0;

    const tile =
        "rounded-2xl border border-white/20 dark:border-slate-700/60 bg-white/95 dark:bg-slate-900/80 backdrop-blur-md shadow-lg p-3.5 flex items-center gap-3";

    return (
        <RevealGroup className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-4" aria-label="Applications by status">
            {STATUS_ORDER.map((id) => {
                const meta = STATUS_META[id];
                const Icon = meta.icon;
                return (
                    <RevealItem key={id} className={tile}>
                        <span className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${meta.tile}`}>
                            <Icon size={20} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                            <div className="text-2xl font-bold leading-none text-gray-900 dark:text-slate-100 tabular-nums">
                                <NumberTicker value={counts[id]} className="text-gray-900 dark:text-slate-100 tracking-normal" />
                            </div>
                            <div className="text-xs text-gray-500 dark:text-slate-400 mt-1">{meta.label}</div>
                        </div>
                    </RevealItem>
                );
            })}
            <RevealItem className={`${tile} col-span-2 sm:col-span-1`}>
                <span className="h-10 w-10 shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400 to-emerald-400 text-gray-900">
                    <TrendingUp size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                    <div className="text-2xl font-bold leading-none text-gray-900 dark:text-slate-100 tabular-nums">
                        <NumberTicker value={responseRate} className="text-gray-900 dark:text-slate-100 tracking-normal" />%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-slate-400 mt-1">Response rate</div>
                    <div className="mt-1.5 h-1 rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden" aria-hidden="true">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-[width] duration-700"
                            style={{ width: `${responseRate}%` }}
                        />
                    </div>
                </div>
            </RevealItem>
        </RevealGroup>
    );
}

"use client";

import { Briefcase, LogOut } from "lucide-react";
import ThemeToggle from "@/components/dashboard/ThemeToggle";
import { NumberTicker } from "@/components/magicui/number-ticker";

interface DashboardHeaderProps {
    userName?: string | null;
    totalElements: number;
    hasSessionError: boolean;
    onLogout: () => void;
}

function greeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
}

export default function DashboardHeader({
                                            userName,
                                            totalElements,
                                            hasSessionError,
                                            onLogout,
                                        }: DashboardHeaderProps) {
    // "Karthikeyan Rajendran" → "Karthikeyan"; an email falls back to the part before @
    const firstName = (userName ?? "").split(/[\s@]/)[0] || "there";

    return (
        <header className="relative overflow-hidden bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-lg p-4 sm:p-5 mb-4 border border-white/20 dark:border-slate-700/60">
            {/* Soft brand glow */}
            <div className="pointer-events-none absolute -top-24 -left-10 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl" aria-hidden="true" />

            <div className="relative flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                        <Briefcase className="text-gray-900" size={22} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-slate-400">Job Tracker</p>
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-slate-100 truncate">
                            {greeting()}, {firstName}
                        </h1>
                    </div>

                    <div className="hidden md:flex items-baseline gap-1.5 ml-2 pl-4 border-l border-gray-200 dark:border-slate-700">
                        <NumberTicker
                            value={totalElements}
                            className="text-2xl font-bold tracking-normal bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent dark:text-transparent"
                        />
                        <span className="text-sm text-gray-500 dark:text-slate-400">applications tracked</span>
                    </div>

                    {hasSessionError && (
                        <span role="status" className="text-xs text-red-600 bg-red-50 dark:bg-red-500/15 dark:text-red-300 px-2 py-1 rounded-full border border-red-200 dark:border-red-500/30">
                            Session error — please sign in again
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    {/* Destructive action kept quieter than the primary actions */}
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:border-red-300 hover:text-red-600 hover:bg-red-50 dark:hover:border-red-500/40 dark:hover:text-red-300 dark:hover:bg-red-500/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                    >
                        <LogOut size={16} aria-hidden="true" />
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </div>
        </header>
    );
}

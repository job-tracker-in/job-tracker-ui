"use client";

import Link from "next/link";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import {
    ArrowRight, Columns3, ExternalLink, Filter, History, Move, NotebookPen, Puzzle, Sparkles, Table2, type LucideIcon,
} from "lucide-react";
import { StoryScene } from "./StoryScene";
import { OfferReveal } from "./OfferReveal";
import { T, featureWindow, seeded } from "./timeline";

const EXTENSION_URL = "https://chromewebstore.google.com/detail/job-tracker-extension/gmpcfhjnmladcmlnpemnegmiddeebdce";

const features: { icon: LucideIcon; title: string; desc: string }[] = [
    { icon: Columns3, title: "Kanban Board", desc: "Your whole search at a glance: Applied, Interview, Offer, Rejected and Withdrawn." },
    { icon: Move, title: "Drag & Drop", desc: "Move a card to the next column and the status updates. No forms." },
    { icon: NotebookPen, title: "Notes & Details", desc: "Company, role, location, salary and notes, all on one card." },
    { icon: History, title: "Status History", desc: "See when you applied, when you heard back and every change in between." },
    { icon: ExternalLink, title: "Direct Job Links", desc: "One click opens the original posting when it is time to prep." },
    { icon: Filter, title: "Filter & Sort", desc: "Find any application by status, company or date in seconds." },
    { icon: Table2, title: "Table View", desc: "Switch to a compact table for quick reviews and bulk clean-up." },
];

const primaryButton =
    "group inline-flex items-center justify-center gap-2 px-8 py-3.5 md:px-10 md:py-4 bg-[#00FFA3] text-[#0A0E27] font-bold uppercase border-2 border-[#00FFA3] hover:bg-transparent hover:text-[#00FFA3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FFA3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816]";
const secondaryButton =
    "inline-flex items-center justify-center gap-2 px-8 py-3.5 md:px-10 md:py-4 font-bold uppercase border-2 border-white/15 text-[#E8F0FF] hover:border-[#00FFA3] hover:text-[#00FFA3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FFA3]";

// ---------- reduced-motion preference without a hydration mismatch ----------
const query = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
}
function usePrefersReducedMotion() {
    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

export function ScrollStory() {
    return usePrefersReducedMotion() ? <StaticStory /> : <AnimatedStory />;
}

// ---------- shared copy ----------
function HeroCopy({ compact = false }: { compact?: boolean }) {
    return (
        <div>
            <span className="inline-flex items-center gap-2 border border-[#00FFA3]/30 bg-[#00FFA3]/10 px-3 py-1 md:px-4 md:py-1.5 text-[10px] md:text-xs uppercase tracking-widest font-semibold text-[#00FFA3]">
                <Sparkles size={14} aria-hidden="true" />
                Free · Chrome extension · AI cover letters
            </span>
            <h1 className="mt-4 md:mt-6 text-4xl md:text-5xl 2xl:text-6xl font-extrabold leading-[1.05] mb-4 md:mb-6 [text-wrap:balance]">
                Never Lose Track<br />
                <span className="bg-gradient-to-r from-[#00FFA3] to-[#FFD93D] bg-clip-text text-transparent">Of Your Dream Job</span>
            </h1>
            <p className={`${compact ? "text-base" : "text-base md:text-xl"} text-[#8B92B0] max-w-xl mb-6 md:mb-10 leading-relaxed`}>
                Every application goes in the bucket. Job Tracker keeps them organised from applied to offer, so you can pick the one.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Link href="/login" className={primaryButton}>
                    Get Started
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a href="#features" className={secondaryButton}>See Features</a>
            </div>
        </div>
    );
}

// ---------- animated (scroll-driven) version ----------
function Chapter({ p, win, exit = true, children }: { p: MotionValue<number>; win: readonly number[]; exit?: boolean; children: ReactNode }) {
    const input = exit ? [...win] : [win[0], win[1]];
    const opacity = useTransform(p, input, exit ? [0, 1, 1, 0] : [0, 1]);
    const scale = useTransform(p, input, exit ? [0.7, 1, 1, 1.22] : [0.7, 1]);
    const filter = useTransform(p, input, exit ? ["blur(14px)", "blur(0px)", "blur(0px)", "blur(10px)"] : ["blur(14px)", "blur(0px)"]);
    const visibility = useTransform(opacity, (v) => (v < 0.02 ? "hidden" : "visible"));
    const pointerEvents = useTransform(opacity, (v) => (v > 0.6 ? "auto" : "none"));
    return (
        <motion.div style={{ opacity, scale, filter, visibility, pointerEvents }} className="absolute inset-0 flex flex-col justify-center origin-center lg:origin-left">
            {children}
        </motion.div>
    );
}

const dust = (() => {
    const r = seeded(3);
    return Array.from({ length: 42 }, () => ({
        left: r() * 100, top: r() * 100, size: 1 + r() * 2.5, depth: 0.2 + r() * 1.2,
        color: r() > 0.75 ? "#FFD93D" : r() > 0.3 ? "#00FFA3" : "#ffffff", alpha: 0.25 + r() * 0.5,
    }));
})();

function Dust({ p, d }: { p: MotionValue<number>; d: (typeof dust)[number] }) {
    const y = useTransform(p, [0, 1], [0, -d.depth * 700]);
    return (
        <motion.span
            className="absolute rounded-full"
            style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size, backgroundColor: d.color, opacity: d.alpha, y }}
        />
    );
}

function Backdrop({ p }: { p: MotionValue<number> }) {
    const green = useTransform(p, [0.84, 0.95], [1, 0.25]);
    const gold = useTransform(p, [0.84, 0.95], [0, 1]);
    const gridY = useTransform(p, (v) => `${v * 1600}px`);
    return (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <motion.div style={{ opacity: green }} className="absolute right-[-10%] top-[8%] h-[70vh] w-[70vh] rounded-full bg-[#00FFA3]/12 blur-[120px]" />
            <div className="absolute left-[-12%] top-[35%] h-[55vh] w-[55vh] rounded-full bg-[#7C3AED]/15 blur-[130px]" />
            <motion.div style={{ opacity: gold }} className="absolute left-1/2 top-1/2 h-[95vh] w-[95vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD93D]/15 blur-[150px]" />
            {/* perspective floor that rolls forward as you scroll */}
            <div className="absolute inset-x-0 bottom-0 h-[42%] overflow-hidden [perspective:420px] [mask-image:linear-gradient(to_top,black_25%,transparent)]">
                <motion.div
                    style={{ backgroundPositionY: gridY }}
                    className="absolute inset-x-[-60%] top-0 h-[220%] origin-top [transform:rotateX(72deg)] bg-[linear-gradient(90deg,rgba(0,255,163,0.22)_1px,transparent_1px),linear-gradient(rgba(0,255,163,0.22)_1px,transparent_1px)] bg-[length:64px_64px]"
                />
            </div>
            {dust.map((d, i) => (
                <Dust key={i} p={p} d={d} />
            ))}
        </div>
    );
}

function Camera({ p, children }: { p: MotionValue<number>; children: ReactNode }) {
    // push in while thinking and picking, back to 1 at the hand-off, then step back as the letter takes over
    const scale = useTransform(p, [0, 0.57, 0.66, 0.72, 0.78, 0.8, T.handoff, 0.9], [1, 1.04, 1.1, 1.1, 1.04, 1, 1, 0.94]);
    const opacity = useTransform(p, [0.86, 0.93], [1, 0.3]);
    const filter = useTransform(p, [0.86, 0.93], ["blur(0px)", "blur(3px)"]);
    return (
        <motion.div style={{ scale, opacity, filter }} className="absolute inset-0 origin-[62%_58%]">
            {children}
        </motion.div>
    );
}

function AnimatedStory() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35, restDelta: 0.0002 });
    const rail = useTransform(p, [0, 1], [0, 1]);
    const hint = useTransform(p, [0, 0.03], [1, 0]);
    // the section is 7 screens tall and scrolls 6 of them, so progress x maps to top = x * 6/7
    const featureAnchor = `${(featureWindow(0)[1] * 6) / 7 * 100}%`;

    return (
        <section ref={ref} className="relative z-10 h-[700vh]" aria-label="Job Tracker: from applications to an offer">
            <div id="features" className="absolute left-0 h-px w-px" style={{ top: featureAnchor }} />
            <ul className="sr-only">
                {features.map((f) => (
                    <li key={f.title}>{f.title}: {f.desc}</li>
                ))}
            </ul>

            <div className="sticky top-0 h-svh overflow-hidden">
                <Backdrop p={p} />

                <div className="relative mx-auto flex h-full max-w-7xl flex-col px-[5%] pb-4 pt-[118px] md:pt-28 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-10 lg:px-8 lg:pb-8">
                    {/* scene (top on mobile, right on desktop) */}
                    <div className="relative order-1 aspect-[600/520] w-full max-w-[48svh] mx-auto lg:max-w-none shrink-0 [container-type:inline-size] lg:order-2">
                        <Camera p={p}>
                            <StoryScene progress={p} />
                        </Camera>
                        <OfferReveal progress={p} />
                    </div>

                    {/* chapters */}
                    <div className="relative order-2 min-h-0 flex-1 lg:order-1 lg:h-[72%]">
                        <Chapter p={p} win={T.heroOut}>
                            <HeroCopy />
                        </Chapter>

                        {features.map(({ icon: Icon, title, desc }, k) => (
                            <Chapter key={title} p={p} win={featureWindow(k)}>
                                <div className="mb-4 md:mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#00FFA3]">
                                    <span className="tabular-nums">0{k + 1}</span>
                                    <span className="h-px w-10 bg-[#00FFA3]/50" />
                                    <span className="text-[#8B92B0]">of 07</span>
                                </div>
                                <div className="mb-4 md:mb-6 flex h-14 w-14 md:h-20 md:w-20 items-center justify-center rounded-2xl border border-[#00FFA3]/40 bg-[#00FFA3]/10 shadow-[0_0_60px_-8px_rgba(0,255,163,0.55)]">
                                    <Icon className="h-7 w-7 md:h-10 md:w-10 text-[#00FFA3]" strokeWidth={1.5} aria-hidden="true" />
                                </div>
                                <h2 className="mb-3 md:mb-4 text-3xl md:text-5xl 2xl:text-6xl font-extrabold leading-tight">{title}</h2>
                                <p className="max-w-md text-base md:text-xl leading-relaxed text-[#8B92B0]">{desc}</p>
                            </Chapter>
                        ))}

                        <Chapter p={p} win={T.think}>
                            <div className="mb-3 md:mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#A855F7]">Then comes the hard part</div>
                            <h2 className="mb-3 md:mb-4 text-3xl md:text-5xl 2xl:text-6xl font-extrabold leading-tight">
                                Which one is <span className="bg-gradient-to-r from-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent">the one?</span>
                            </h2>
                            <p className="max-w-md text-base md:text-xl leading-relaxed text-[#8B92B0]">
                                Interviews, follow-ups and rejections all in view, so you decide with a clear head.
                            </p>
                        </Chapter>

                        <Chapter p={p} win={T.pick}>
                            <div className="mb-3 md:mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#FFD93D]">Found it</div>
                            <h2 className="mb-3 md:mb-4 text-3xl md:text-5xl 2xl:text-6xl font-extrabold leading-tight">Pick it. Prep it. Nail it.</h2>
                            <p className="max-w-md text-base md:text-xl leading-relaxed text-[#8B92B0]">
                                Notes, links and the full history are right there when the call comes.
                            </p>
                        </Chapter>

                        <Chapter p={p} win={T.offerText} exit={false}>
                            <div className="mb-3 md:mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#FFD93D]">Offer received</div>
                            <h2 className="mb-4 md:mb-6 text-4xl md:text-6xl 2xl:text-7xl font-extrabold leading-[1.05]">
                                That&apos;s the{" "}
                                <span className="bg-gradient-to-r from-[#FFD93D] to-[#00FFA3] bg-clip-text text-transparent">offer.</span>
                            </h2>
                            <p className="mb-6 md:mb-10 max-w-md text-base md:text-xl leading-relaxed text-[#8B92B0]">
                                Start tracking today. Free, no credit card, no setup.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                                <Link href="/login" className={primaryButton}>
                                    Start Tracking
                                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </Link>
                                <a href={EXTENSION_URL} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                                    <Puzzle size={18} aria-hidden="true" />
                                    Add to Chrome
                                </a>
                            </div>
                        </Chapter>
                    </div>
                </div>

                {/* scroll hint + progress rail */}
                <motion.div style={{ opacity: hint }} className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#8B92B0] md:flex" aria-hidden="true">
                    <span className="flex h-9 w-6 justify-center rounded-full border-2 border-white/25 pt-1.5">
                        <span className="story-anim story-hint h-2 w-1 rounded-full bg-[#00FFA3]" />
                    </span>
                    Scroll to apply
                </motion.div>
                <div className="pointer-events-none absolute right-5 top-1/2 hidden h-48 w-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/10 lg:block" aria-hidden="true">
                    <motion.div style={{ scaleY: rail }} className="h-full w-full origin-top bg-gradient-to-b from-[#00FFA3] via-[#A855F7] to-[#FFD93D]" />
                </div>
            </div>
        </section>
    );
}

// ---------- reduced motion: same content, no scroll animation ----------
function StaticStory() {
    const held = useMotionValue(0.805); // final pose: the offer held up
    return (
        <>
            <section className="relative z-10 px-[5%] pt-12 pb-16 md:pt-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
                    <HeroCopy compact />
                    <div className="relative aspect-[600/520] w-full">
                        <StoryScene progress={held} />
                    </div>
                </div>
            </section>
            <section id="features" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-[5%] py-16">
                <h2 className="mb-10 text-center text-4xl md:text-5xl font-extrabold">Everything You Need</h2>
                <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map(({ icon: Icon, title, desc }) => (
                        <li key={title} className="border border-white/10 bg-white/5 p-8">
                            <Icon className="mb-4 h-8 w-8 text-[#00FFA3]" strokeWidth={1.5} aria-hidden="true" />
                            <h3 className="mb-2 text-2xl font-bold">{title}</h3>
                            <p className="text-[#8B92B0]">{desc}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
}

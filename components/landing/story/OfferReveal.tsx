"use client";

import { easeInOut, motion, useTransform, type MotionValue } from "framer-motion";
import { HAND_CARD, LETTER_W, T, VB, seeded } from "./timeline";

/**
 * The picked card leaves the hand, flies to the centre, flips in 3D and becomes an offer letter,
 * with light rays and confetti behind it. It lives in the same box as the SVG scene (and sizes itself
 * in cqw of that box), so it starts exactly where the SVG card was.
 */

const rnd = seeded(42);
const CONFETTI = Array.from({ length: 44 }, (_, i) => {
    const angle = rnd() * Math.PI * 2;
    const speed = 18 + rnd() * 30;
    return {
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed - 10,
        spin: (rnd() - 0.5) * 900,
        color: ["#FFD93D", "#00FFA3", "#FF6B6B", "#60A5FA", "#A855F7", "#FFF3B0"][i % 6],
        w: 0.8 + rnd() * 0.9,
        round: i % 4 === 0,
    };
});

function Confetti({ progress, c }: { progress: MotionValue<number>; c: (typeof CONFETTI)[number] }) {
    const [a, b] = T.celebrate;
    const t = useTransform(progress, [a, b], [0, 1]);
    const x = useTransform(t, (v) => `${c.dx * v}cqw`);
    const y = useTransform(t, (v) => `${c.dy * v + 34 * v * v}cqw`);
    const rotate = useTransform(t, (v) => c.spin * v);
    const opacity = useTransform(progress, [a, a + 0.006, b - 0.03, b], [0, 1, 1, 0.25]);
    return (
        <motion.span
            className="absolute left-1/2 top-1/2"
            style={{
                x, y, rotate, opacity,
                width: `${c.w}cqw`,
                height: c.round ? `${c.w}cqw` : `${c.w * 0.45}cqw`,
                borderRadius: c.round ? "9999px" : "1px",
                backgroundColor: c.color,
            }}
        />
    );
}

export function OfferReveal({ progress }: { progress: MotionValue<number> }) {
    const start = { left: `${((HAND_CARD.x - VB.x) / VB.w) * 100}%`, top: `${((HAND_CARD.y - VB.y) / VB.h) * 100}%` };
    const left = useTransform(progress, [T.fly[0], T.fly[1]], [start.left, "50%"], { ease: easeInOut });
    const top = useTransform(progress, [T.fly[0], T.fly[1]], [start.top, "50%"], { ease: easeInOut });
    const scale = useTransform(progress, [T.fly[0], T.fly[1], 1], [HAND_CARD.w / LETTER_W, 1.22, 1.3], { ease: [easeInOut, (v) => v] });
    const rotateY = useTransform(progress, [...T.flip], [0, 180], { ease: easeInOut });
    const rotateZ = useTransform(progress, [T.fly[0], 0.86, T.fly[1]], [0, -10, 0]);
    const opacity = useTransform(progress, [T.handoff - 0.004, T.handoff], [0, 1]);
    const rays = useTransform(progress, [0.885, 0.93], [0, 1]);
    const raysScale = useTransform(progress, [0.885, 0.96], [0.4, 1.15]);

    return (
        <div className="pointer-events-none absolute inset-0 [perspective:1400px]" aria-hidden="true">
            {/* light rays */}
            <motion.div style={{ opacity: rays, scale: raysScale }} className="absolute left-1/2 top-1/2 -ml-[50cqw] -mt-[50cqw] h-[100cqw] w-[100cqw]">
                <div className="story-anim story-spin h-full w-full rounded-full bg-[repeating-conic-gradient(from_0deg,rgba(255,217,61,0.2)_0deg_5deg,transparent_5deg_15deg)] [mask-image:radial-gradient(circle,black_15%,transparent_66%)]" />
            </motion.div>

            {CONFETTI.map((c, i) => (
                <Confetti key={i} progress={progress} c={c} />
            ))}

            <motion.div
                style={{ left, top, opacity, x: "-50%", y: "-50%", scale, rotateZ }}
                className="absolute aspect-[300/390] w-[36cqw] [transform-style:preserve-3d]"
            >
                <motion.div style={{ rotateY }} className="relative h-full w-full [transform-style:preserve-3d]">
                    {/* front: the gold card from the bucket */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3cqw] rounded-[2.4cqw] border-[0.5cqw] border-[#FFF3B0] bg-[linear-gradient(135deg,#FFF0A0,#FFD93D_45%,#F59E0B)] shadow-[0_0_8cqw_rgba(255,217,61,0.55)] [backface-visibility:hidden]">
                        <span className="flex h-[13cqw] w-[13cqw] items-center justify-center rounded-full bg-[#0A0E27]">
                            <svg viewBox="0 0 24 24" className="h-[7cqw] w-[7cqw]" fill="none" stroke="#00FFA3" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12.5l4.5 4.5L19 7" />
                            </svg>
                        </span>
                        <span className="text-[6cqw] font-black tracking-[0.12em] text-[#0A0E27]">OFFER</span>
                    </div>

                    {/* back: the offer letter */}
                    <div className="absolute inset-0 overflow-hidden rounded-[2.4cqw] bg-[#FFFDF7] p-[2.6cqw] text-[#0F172A] shadow-[0_3cqw_10cqw_rgba(0,0,0,0.55),0_0_10cqw_rgba(255,217,61,0.35)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                        <div className="absolute inset-[1.2cqw] rounded-[1.6cqw] border-[0.25cqw] border-[#E9C46A]/70" />
                        <div className="relative flex h-full flex-col">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-[1cqw]">
                                    <span className="h-[3.6cqw] w-[3.6cqw] rounded-[0.9cqw] bg-[linear-gradient(135deg,#00FFA3,#22D3EE)]" />
                                    <span className="text-[1.5cqw] font-extrabold tracking-wide">Your Dream Co.</span>
                                </div>
                                <span className="text-[1.1cqw] text-slate-400">Today</span>
                            </div>
                            <div className="mt-[3cqw] text-[1.1cqw] font-bold uppercase tracking-[0.35em] text-[#B7791F]">Offer letter</div>
                            <div className="mt-[0.8cqw] text-[3.7cqw] font-black leading-none">Congratulations!</div>
                            <p className="mt-[1.6cqw] text-[1.35cqw] leading-snug text-slate-600">
                                We are delighted to offer you the role of
                            </p>
                            <p className="text-[1.9cqw] font-extrabold text-emerald-600">Software Engineer</p>
                            <div className="mt-[2cqw] space-y-[1cqw]">
                                {["100%", "92%", "96%", "70%"].map((w, i) => (
                                    <div key={i} className="h-[0.7cqw] rounded-full bg-slate-200" style={{ width: w }} />
                                ))}
                            </div>
                            <div className="mt-auto flex items-end justify-between">
                                <div>
                                    <svg viewBox="0 0 120 40" className="h-[4.4cqw] w-[12cqw]" fill="none" stroke="#1E3A8A" strokeWidth={2.4} strokeLinecap="round">
                                        <path d="M4 30c10-22 18-22 16-4s10-20 18-12-4 18 8 8 12-14 18-6 6 10 18 2 14-6 34-8" />
                                    </svg>
                                    <div className="mt-[0.4cqw] h-[0.2cqw] w-[13cqw] bg-slate-300" />
                                    <div className="mt-[0.5cqw] text-[1.05cqw] text-slate-500">Hiring Manager</div>
                                </div>
                                <span className="flex h-[8cqw] w-[8cqw] rotate-[-14deg] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFE58A,#F59E0B_60%,#B45309)] shadow-[0_0.6cqw_1.6cqw_rgba(180,83,9,0.45)] ring-[0.5cqw] ring-[#FDE68A]/60">
                                    <svg viewBox="0 0 24 24" className="h-[4cqw] w-[4cqw]" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 12.5l4.5 4.5L19 7" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

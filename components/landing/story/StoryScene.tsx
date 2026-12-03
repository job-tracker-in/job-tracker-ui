"use client";

import { useEffect, useRef } from "react";
import { easeIn, motion, transform, useTransform, type MotionValue } from "framer-motion";
import { ARM, VB, seeded } from "./timeline";

/**
 * The story scene (original SVG artwork): applications fall into a glowing bucket as the page scrolls,
 * a tech person thinks it over, reaches in and lifts out the one gold card that becomes the offer.
 *
 * The arm is a 2-joint rig (shoulder, elbow) whose angles come from ARM in timeline.ts. Arm, lean, eyes,
 * mouth and the bucket counter are written straight to SVG attributes from one scroll subscription, so
 * the pose can never drift out of sync with the scroll position.
 */

// ---------- falling applications ----------
const ACCENTS = ["#FBBF24", "#60A5FA", "#FB7185", "#A78BFA", "#34D399", "#F472B6"];
const LETTERS = "NGIAUHSWCVPMTKRLOYBDEFJX";
const rnd = seeded(7);
const CARDS = Array.from({ length: 24 }, (_, i) => {
    const s = 0.02 + i * 0.0225;
    return {
        s,
        e: s + 0.055,
        x: 305 + Math.round(rnd() * 190),
        r0: Math.round(rnd() * 50 - 25),
        r1: Math.round(rnd() * 30 - 15),
        accent: ACCENTS[i % ACCENTS.length],
        letter: LETTERS[i],
    };
});
const SHOULDER = { x: 656, y: 458 };
const SEG = 70;

function JobCard({ accent, letter }: { accent: string; letter: string }) {
    return (
        <g>
            <rect x={-35} y={-23} width={70} height={46} rx={7} fill="#111836" stroke="#2C3A70" strokeWidth={1.2} />
            <rect x={-35} y={-23} width={5} height={46} rx={2.5} fill={accent} />
            <rect x={-25} y={-15} width={15} height={15} rx={3.5} fill={accent} />
            <text x={-17.5} y={-4} textAnchor="middle" fontSize={10} fontWeight={800} fill="#0A0E27">{letter}</text>
            <rect x={-5} y={-14} width={32} height={4} rx={2} fill="#E8F0FF" opacity={0.85} />
            <rect x={-5} y={-6} width={22} height={3} rx={1.5} fill="#8B92B0" opacity={0.6} />
            <rect x={-25} y={6} width={26} height={9} rx={4.5} fill={accent} opacity={0.28} />
            <rect x={6} y={9} width={20} height={3} rx={1.5} fill="#8B92B0" opacity={0.45} />
        </g>
    );
}

function FallingCard({ progress, c }: { progress: MotionValue<number>; c: (typeof CARDS)[number] }) {
    const y = useTransform(progress, [c.s, c.e, c.e + 0.012], [VB.y - 60, 440, 540], { ease: [easeIn, (t) => t] });
    const rotate = useTransform(progress, [c.s, c.e], [c.r0, c.r1]);
    const opacity = useTransform(progress, [c.s, c.s + 0.004, c.e + 0.008, c.e + 0.012], [0, 1, 1, 0]);
    const tail = useTransform(progress, [c.s, c.s + (c.e - c.s) * 0.6, c.e], [0, 0.55, 0.9]);
    // ripple on the rim when the card drops in
    const ring = useTransform(progress, [c.e - 0.002, c.e + 0.022], [0.3, 1.8]);
    const ringOpacity = useTransform(progress, [c.e - 0.004, c.e, c.e + 0.022], [0, 0.9, 0]);
    return (
        <>
            <motion.g style={{ x: c.x, y, rotate, opacity }}>
                <motion.rect x={-28} y={-95} width={56} height={72} rx={6} fill={`url(#tail-${c.accent.slice(1)})`} style={{ opacity: tail }} />
                <JobCard accent={c.accent} letter={c.letter} />
            </motion.g>
            <motion.ellipse cx={c.x} cy={432} rx={34} ry={6} fill="none" stroke={c.accent} strokeWidth={2} style={{ scale: ring, opacity: ringOpacity }} />
        </>
    );
}

function Sparkle({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
    const d = `M${x} ${y - r * 2}L${x + r * 0.45} ${y - r * 0.45}L${x + r * 2} ${y}L${x + r * 0.45} ${y + r * 0.45}L${x} ${y + r * 2}L${x - r * 0.45} ${y + r * 0.45}L${x - r * 2} ${y}L${x - r * 0.45} ${y - r * 0.45}Z`;
    return <path d={d} fill={fill} />;
}

function Gear({ cx, cy, r, teeth, fill }: { cx: number; cy: number; r: number; teeth: number; fill: string }) {
    const pts: string[] = [];
    for (let i = 0; i < teeth * 2; i++) {
        const a = (Math.PI * i) / teeth;
        const rr = i % 2 ? r * 0.78 : r;
        const a2 = a + Math.PI / teeth / 2;
        pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`, `${cx + rr * Math.cos(a2)},${cy + rr * Math.sin(a2)}`);
    }
    return (
        <g>
            <polygon points={pts.join(" ")} fill={fill} />
            <circle cx={cx} cy={cy} r={r * 0.32} fill="#0A0E27" />
        </g>
    );
}

export function StoryScene({ progress }: { progress: MotionValue<number> }) {
    const personRef = useRef<SVGGElement>(null);
    const upperRef = useRef<SVGGElement>(null);
    const foreRef = useRef<SVGGElement>(null);
    const holdRef = useRef<SVGGElement>(null);
    const heldCardRef = useRef<SVGGElement>(null);
    const eyesRef = useRef<SVGGElement>(null);
    const smileRef = useRef<SVGPathElement>(null);
    const hmmRef = useRef<SVGPathElement>(null);
    const grinRef = useRef<SVGGElement>(null);
    const counterRef = useRef<SVGTSpanElement>(null);

    useEffect(() => {
        const t1 = transform(ARM.p, ARM.t1);
        const t2 = transform(ARM.p, ARM.t2);
        const lean = transform(ARM.p, ARM.lean);
        const eyeP = [0, 0.57, 0.6, 0.7, 0.74, 0.77, 0.81, 0.88];
        const eyeX = transform(eyeP, [-4, -4, -2, -2, -5, -5, -3, 0]);
        const eyeY = transform(eyeP, [3, 3, -5, -5, 4, 4, -5, 0]);
        const held = transform([0.75, 0.757, 0.811, 0.816], [0, 1, 1, 0]);
        const smile = transform([0, 0.585, 0.6], [1, 1, 0]);
        const hmm = transform([0.585, 0.6, 0.7, 0.72], [0, 1, 1, 0]);
        const grin = transform([0.7, 0.72], [0, 1]);

        const apply = (p: number) => {
            const a = t1(p), b = t2(p), l = lean(p);
            personRef.current?.setAttribute("transform", `rotate(${l} 700 636)`);
            upperRef.current?.setAttribute("transform", `translate(${SHOULDER.x} ${SHOULDER.y}) rotate(${a})`);
            foreRef.current?.setAttribute("transform", `translate(0 ${SEG}) rotate(${b})`);
            // keep the held card upright whatever the arm does
            holdRef.current?.setAttribute("transform", `translate(0 ${SEG}) rotate(${-(a + b + l)})`);
            heldCardRef.current?.setAttribute("opacity", String(held(p)));
            eyesRef.current?.setAttribute("transform", `translate(${eyeX(p)} ${eyeY(p)})`);
            smileRef.current?.setAttribute("opacity", String(smile(p)));
            hmmRef.current?.setAttribute("opacity", String(hmm(p)));
            grinRef.current?.setAttribute("opacity", String(grin(p)));
            if (counterRef.current) {
                const landed = CARDS.reduce((n, c) => n + (p >= c.e ? 1 : 0), 0);
                counterRef.current.textContent = String(landed * 2);
            }
        };
        apply(progress.get());
        return progress.on("change", apply);
    }, [progress]);

    // bucket fills up, glows more as it fills, flashes gold when "the one" is found
    const pileY = useTransform(progress, [0.03, 0.6], [44, -4]);
    const fillGlow = useTransform(progress, [0, 0.6], [0.15, 0.6]);
    const goldFlash = useTransform(progress, [0.725, 0.755, 0.8], [0, 1, 0]);
    const hoverOpacity = useTransform(progress, [0, 0.03], [1, 0]);
    // thinking
    const bubble = useTransform(progress, [0.585, 0.605, 0.7, 0.718], [0, 1, 1, 0]);
    const carouselX = useTransform(progress, [0.6, 0.675], [0, -220]);
    const question = useTransform(progress, [0.6, 0.66, 0.668], [1, 1, 0]);
    const bulb = useTransform(progress, [0.664, 0.674], [0, 1]);
    const bulbScale = useTransform(progress, [0.664, 0.674, 0.68], [0.4, 1.25, 1]);
    const gearsOpacity = useTransform(progress, [0.585, 0.6, 0.69, 0.705], [0, 1, 1, 0]);
    const gearSpin = useTransform(progress, [0.585, 0.705], [0, 540]);
    const gearSpinBack = useTransform(gearSpin, (v) => -v * 1.4);
    // sparkle burst when the card is held up
    const sparkles = useTransform(progress, [0.785, 0.8, 0.812, 0.82], [0, 1, 1, 0]);
    const sparkleScale = useTransform(progress, [0.785, 0.805], [0.5, 1.1]);

    return (
        <svg
            viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
            className="h-full w-full overflow-visible"
            role="img"
            aria-label="Job applications fall into a bucket; a tech person thinks, reaches in and pulls out the one card that becomes an offer letter"
        >
            <defs>
                <linearGradient id="st-body" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#101942" />
                    <stop offset="100%" stopColor="#060A22" />
                </linearGradient>
                <linearGradient id="st-sheen" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#fff" stopOpacity={0} />
                    <stop offset="22%" stopColor="#fff" stopOpacity={0.1} />
                    <stop offset="34%" stopColor="#fff" stopOpacity={0} />
                    <stop offset="80%" stopColor="#00FFA3" stopOpacity={0.06} />
                    <stop offset="100%" stopColor="#fff" stopOpacity={0} />
                </linearGradient>
                <radialGradient id="st-inner" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#0E2A3A" />
                    <stop offset="100%" stopColor="#02040D" />
                </radialGradient>
                <radialGradient id="st-gold-glow">
                    <stop offset="0%" stopColor="#FFD93D" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#FFD93D" stopOpacity={0} />
                </radialGradient>
                <radialGradient id="st-green-glow">
                    <stop offset="0%" stopColor="#00FFA3" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#00FFA3" stopOpacity={0} />
                </radialGradient>
                <linearGradient id="st-gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFF0A0" />
                    <stop offset="45%" stopColor="#FFD93D" />
                    <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                <linearGradient id="st-hoodie" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4338CA" />
                    <stop offset="100%" stopColor="#1E1B4B" />
                </linearGradient>
                <linearGradient id="st-hair" x1="0" y1="0" x2="1" y2="0.4">
                    <stop offset="0%" stopColor="#FF3D71" />
                    <stop offset="50%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
                <linearGradient id="st-visor" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0B1B3A" />
                    <stop offset="100%" stopColor="#050816" />
                </linearGradient>
                <linearGradient id="st-visor-edge" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#FF3D71" />
                </linearGradient>
                {ACCENTS.map((a) => (
                    <linearGradient key={a} id={`tail-${a.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={a} stopOpacity={0} />
                        <stop offset="100%" stopColor={a} stopOpacity={0.35} />
                    </linearGradient>
                ))}
                <filter id="st-neon" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="b" />
                    <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <filter id="st-soft" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="10" />
                </filter>
                <clipPath id="st-visor-clip">
                    <rect x={666} y={366} width={68} height={26} rx={13} />
                </clipPath>
                <clipPath id="st-bubble-clip">
                    <rect x={418} y={198} width={204} height={56} rx={20} />
                </clipPath>
            </defs>

            {/* floor shadows + under-glow */}
            <motion.ellipse cx={400} cy={630} rx={190} ry={22} fill="url(#st-green-glow)" style={{ opacity: fillGlow }} />
            <ellipse cx={400} cy={630} rx={140} ry={12} fill="#000" opacity={0.55} />
            <ellipse cx={702} cy={640} rx={72} ry={10} fill="#000" opacity={0.5} />

            {/* bucket opening (back) */}
            <ellipse cx={400} cy={430} rx={140} ry={22} fill="url(#st-inner)" />
            <path d="M260 430 A140 22 0 0 1 540 430" fill="none" stroke="#00FFA3" strokeOpacity={0.45} strokeWidth={2.5} />

            {/* cards already inside, rising as the bucket fills */}
            <motion.g style={{ y: pileY }}>
                <g transform="translate(330 432) rotate(-22)"><JobCard accent="#FBBF24" letter="Q" /></g>
                <g transform="translate(470 428) rotate(18)"><JobCard accent="#60A5FA" letter="D" /></g>
                <g transform="translate(395 424) rotate(-6)"><JobCard accent="#FB7185" letter="B" /></g>
                <g transform="translate(436 436) rotate(30)"><JobCard accent="#A78BFA" letter="E" /></g>
                <g transform="translate(362 438) rotate(10)"><JobCard accent="#34D399" letter="Z" /></g>
            </motion.g>
            {/* the one: gold glow inside the bucket when the hand finds it */}
            <motion.ellipse cx={505} cy={440} rx={70} ry={20} fill="url(#st-gold-glow)" style={{ opacity: goldFlash }} />

            {/* hovering cards before the first scroll */}
            <motion.g style={{ opacity: hoverOpacity }}>
                {[
                    { x: 340, y: 300, r: -12, a: "#FBBF24", l: "A", d: "0s" },
                    { x: 450, y: 250, r: 9, a: "#60A5FA", l: "N", d: "-1.2s" },
                    { x: 400, y: 345, r: -4, a: "#FB7185", l: "S", d: "-0.6s" },
                ].map((h) => (
                    <g key={h.l} transform={`translate(${h.x} ${h.y})`}>
                        <g className="story-anim story-hover" style={{ ["--r" as string]: `${h.r}deg`, animationDelay: h.d }}>
                            <JobCard accent={h.a} letter={h.l} />
                        </g>
                    </g>
                ))}
            </motion.g>

            {/* falling applications (they disappear behind the bucket front) */}
            {CARDS.map((c, i) => (
                <FallingCard key={i} progress={progress} c={c} />
            ))}

            {/* ---------- the tech person ---------- */}
            <g ref={personRef}>
                <g className="story-anim story-bob">
                    {/* legs + neon sneakers */}
                    <rect x={676} y={548} width={21} height={82} rx={9} fill="#232A4D" />
                    <rect x={704} y={548} width={21} height={82} rx={9} fill="#1D2342" />
                    <rect x={660} y={624} width={40} height={14} rx={7} fill="#F8FAFC" />
                    <rect x={702} y={624} width={40} height={14} rx={7} fill="#E2E8F0" />
                    <rect x={660} y={635} width={40} height={4} rx={2} fill="#00FFA3" />
                    <rect x={702} y={635} width={40} height={4} rx={2} fill="#00FFA3" />

                    {/* hood + hoodie */}
                    <path d="M668 448 Q700 474 732 448 Q726 430 700 430 Q674 430 668 448Z" fill="#262262" />
                    <path d="M652 472 Q652 446 676 442 L724 442 Q748 446 748 472 L752 556 Q700 570 648 556 Z" fill="url(#st-hoodie)" />
                    <path d="M672 520 L728 520 L736 552 Q700 560 664 552 Z" fill="#fff" opacity={0.07} />
                    <text x={700} y={503} textAnchor="middle" fontSize={21} fontWeight={800} fill="#00FFA3" filter="url(#st-neon)" fontFamily="ui-monospace, monospace">
                        {"</>"}
                    </text>
                    <path d="M690 448 L688 476 M710 448 L712 476" stroke="#A5B4FC" strokeWidth={2} strokeLinecap="round" />
                    <circle cx={688} cy={478} r={2.5} fill="#A5B4FC" />
                    <circle cx={712} cy={478} r={2.5} fill="#A5B4FC" />

                    {/* back arm holding a coffee mug */}
                    <path d="M744 458 L758 512 L738 530" fill="none" stroke="#2E2A7A" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
                    <rect x={706} y={510} width={26} height={30} rx={5} fill="#0B1022" stroke="#00FFA3" strokeWidth={1.5} />
                    <text x={719} y={530} textAnchor="middle" fontSize={10} fontWeight={700} fill="#00FFA3" fontFamily="ui-monospace, monospace">{"{ }"}</text>
                    <circle cx={737} cy={528} r={9} fill="#F2C18D" />
                    {[712, 719, 726].map((x, i) => (
                        <path
                            key={x}
                            d={`M${x} 504 q-4 -6 0 -12 q4 -6 0 -12`}
                            fill="none"
                            stroke="#CBD5E1"
                            strokeWidth={2}
                            strokeLinecap="round"
                            className="story-anim story-steam"
                            style={{ animationDelay: `${i * 0.5}s` }}
                        />
                    ))}

                    {/* neck + head */}
                    <rect x={690} y={412} width={20} height={32} rx={7} fill="#DDA371" />
                    <ellipse cx={700} cy={382} rx={36} ry={40} fill="#F2C18D" />
                    <circle cx={676} cy={402} r={5} fill="#FF8FA3" opacity={0.45} />
                    <circle cx={724} cy={402} r={5} fill="#FF8FA3" opacity={0.45} />

                    {/* wild neon hair */}
                    <path
                        d="M664 372 L650 352 L640 332 L664 340 L656 306 L682 326 L688 288 L704 322 L724 292 L724 326 L752 310 L738 342 L758 346 L740 366 L736 372 Q712 344 690 350 Q672 354 664 372Z"
                        fill="url(#st-hair)"
                    />
                    <path d="M688 300 L698 326 M724 300 L716 326" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" />

                    {/* headphones with mic */}
                    <path d="M662 388 Q658 326 700 320 Q742 326 738 388" fill="none" stroke="#0B1022" strokeWidth={8} strokeLinecap="round" />
                    <path d="M664 380 Q662 330 700 325 Q738 330 736 380" fill="none" stroke="#00FFA3" strokeOpacity={0.6} strokeWidth={1.5} />
                    <rect x={649} y={366} width={19} height={36} rx={9} fill="#0B1022" stroke="#00FFA3" strokeWidth={2} filter="url(#st-neon)" />
                    <rect x={732} y={366} width={19} height={36} rx={9} fill="#0B1022" stroke="#00FFA3" strokeWidth={2} filter="url(#st-neon)" />
                    <path d="M658 400 Q662 420 686 414" fill="none" stroke="#0B1022" strokeWidth={3} strokeLinecap="round" />
                    <circle cx={687} cy={413} r={3.2} fill="#00FFA3" />

                    {/* cyber visor with scrolling code and glowing eyes */}
                    <rect x={666} y={366} width={68} height={26} rx={13} fill="url(#st-visor)" stroke="url(#st-visor-edge)" strokeWidth={2.2} />
                    <g clipPath="url(#st-visor-clip)">
                        <g className="story-anim story-code" opacity={0.4}>
                            {Array.from({ length: 10 }, (_, i) => (
                                <rect key={i} x={672 + ((i * 13) % 34)} y={368 + i * 5} width={10 + ((i * 7) % 16)} height={2} rx={1} fill="#00FFA3" />
                            ))}
                        </g>
                        <g ref={eyesRef}>
                            <circle cx={686} cy={379} r={4.6} fill="#67E8F9" filter="url(#st-neon)" />
                            <circle cx={714} cy={379} r={4.6} fill="#67E8F9" filter="url(#st-neon)" />
                        </g>
                        <path d="M676 392 L694 366 L702 366 L684 392Z" fill="#fff" opacity={0.16} />
                    </g>

                    {/* mouth: smile → hmm → big grin */}
                    <path ref={smileRef} d="M690 405 Q700 414 710 405" fill="none" stroke="#3B1D1D" strokeWidth={2.6} strokeLinecap="round" />
                    <path ref={hmmRef} d="M692 409 Q696 405 700 409 T709 408" fill="none" stroke="#3B1D1D" strokeWidth={2.6} strokeLinecap="round" opacity={0} />
                    <g ref={grinRef} opacity={0}>
                        <path d="M686 402 Q700 424 714 402Z" fill="#3B1D1D" />
                        <path d="M689 403 L711 403 L709 407 L691 407Z" fill="#fff" />
                    </g>

                    {/* front arm: shoulder → elbow → hand, carrying the picked card */}
                    <g ref={upperRef} transform={`translate(${SHOULDER.x} ${SHOULDER.y}) rotate(8)`}>
                        <rect x={-10} y={-8} width={20} height={SEG + 14} rx={10} fill="#3B33B5" />
                        <g ref={foreRef} transform={`translate(0 ${SEG}) rotate(-4)`}>
                            <rect x={-9} y={-6} width={18} height={SEG + 2} rx={9} fill="#4338CA" />
                            <rect x={-9.5} y={SEG - 14} width={19} height={7} rx={3} fill="#00FFA3" />
                            <circle cx={0} cy={SEG} r={9.5} fill="#F2C18D" />
                            <g ref={holdRef} transform={`translate(0 ${SEG})`}>
                                <g ref={heldCardRef} opacity={0}>
                                    <g transform="translate(0 -46)">
                                        <circle r={62} fill="url(#st-gold-glow)" opacity={0.6} />
                                        <rect x={-30} y={-39} width={60} height={78} rx={7} fill="url(#st-gold)" stroke="#FFF3B0" strokeWidth={1.5} />
                                        <circle cx={0} cy={-8} r={13} fill="#0A0E27" />
                                        <path d="M-6 -8 L-1.5 -3.5 L6.5 -13" fill="none" stroke="#00FFA3" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                        <text x={0} y={24} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0A0E27" letterSpacing={1}>
                                            OFFER
                                        </text>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>

            {/* bucket front: drawn after the person so the hand dips inside */}
            <path d="M260 430 L292 622 A108 16 0 0 0 508 622 L540 430 A140 22 0 0 1 260 430Z" fill="url(#st-body)" />
            <path d="M260 430 L292 622 A108 16 0 0 0 508 622 L540 430 A140 22 0 0 1 260 430Z" fill="url(#st-sheen)" />
            <path d="M268 480 A132 20 0 0 0 532 480" fill="none" stroke="#00FFA3" strokeOpacity={0.22} strokeWidth={2} />
            <path d="M286 585 A114 18 0 0 0 514 585" fill="none" stroke="#00FFA3" strokeOpacity={0.22} strokeWidth={2} />
            <path d="M260 430 L292 622 A108 16 0 0 0 508 622 L540 430" fill="none" stroke="#00FFA3" strokeOpacity={0.55} strokeWidth={2} />
            <path d="M540 430 A140 22 0 0 1 260 430" fill="none" stroke="#00FFA3" strokeWidth={3.5} filter="url(#st-neon)" />
            <circle cx={263} cy={450} r={5} fill="#0B1022" stroke="#00FFA3" strokeWidth={1.5} />
            <circle cx={537} cy={450} r={5} fill="#0B1022" stroke="#00FFA3" strokeWidth={1.5} />
            <text x={400} y={522} textAnchor="middle" fontSize={15} fontWeight={800} letterSpacing={5} fill="#00FFA3">
                APPLICATIONS
            </text>
            <text x={400} y={568} textAnchor="middle" fontSize={36} fontWeight={800} fill="#E8F0FF" style={{ fontVariantNumeric: "tabular-nums" }}>
                <tspan ref={counterRef}>0</tspan>
            </text>
            <text x={400} y={592} textAnchor="middle" fontSize={11} letterSpacing={3} fill="#8B92B0">
                AND COUNTING
            </text>

            {/* thinking: thought bubble with a carousel of options, then the lightbulb */}
            <motion.g style={{ opacity: bubble, scale: bubble }}>
                <circle cx={650} cy={318} r={6} fill="#F1F5FF" />
                <circle cx={628} cy={290} r={10} fill="#F1F5FF" />
                <g fill="#F1F5FF">
                    <circle cx={455} cy={228} r={42} />
                    <circle cx={505} cy={196} r={52} />
                    <circle cx={565} cy={200} r={48} />
                    <circle cx={598} cy={236} r={38} />
                    <circle cx={530} cy={252} r={42} />
                    <circle cx={470} cy={256} r={32} />
                </g>
                <g clipPath="url(#st-bubble-clip)">
                    <motion.g style={{ x: carouselX }}>
                        {["#FBBF24", "#60A5FA", "#FB7185", "#A78BFA", "#34D399", "#F472B6", "#FBBF24", "#60A5FA"].map((a, i) => (
                            <g key={i} transform={`translate(${452 + i * 56} 226) scale(0.62)`}>
                                <JobCard accent={a} letter={LETTERS[i]} />
                            </g>
                        ))}
                    </motion.g>
                </g>
                <motion.text x={530} y={186} textAnchor="middle" fontSize={34} fontWeight={900} fill="#7C3AED" style={{ opacity: question }}>
                    ?
                </motion.text>
                <motion.g style={{ opacity: bulb, scale: bulbScale }}>
                    <circle cx={530} cy={174} r={26} fill="url(#st-gold-glow)" />
                    <path d="M530 158 a12 12 0 0 1 7 21.7 v4.3 h-14 v-4.3 a12 12 0 0 1 7 -21.7Z" fill="#FFD93D" stroke="#B45309" strokeWidth={1.5} />
                    <rect x={524} y={185} width={12} height={4} rx={1.5} fill="#64748B" />
                    {[[-22, 0], [22, 0], [-16, -16], [16, -16], [0, -24]].map(([dx, dy], i) => (
                        <path key={i} d={`M${530 + dx * 0.8} ${172 + dy * 0.8} L${530 + dx} ${172 + dy}`} stroke="#FFD93D" strokeWidth={2.5} strokeLinecap="round" />
                    ))}
                </motion.g>
            </motion.g>
            <motion.g style={{ opacity: gearsOpacity }}>
                <motion.g style={{ rotate: gearSpin }}>
                    <Gear cx={782} cy={330} r={16} teeth={8} fill="#22D3EE" />
                </motion.g>
                <motion.g style={{ rotate: gearSpinBack }}>
                    <Gear cx={806} cy={302} r={11} teeth={7} fill="#A855F7" />
                </motion.g>
                <text x={770} y={380} fontSize={14} fontWeight={700} fill="#00FFA3" fontFamily="ui-monospace, monospace" opacity={0.8}>
                    {"if (fit) {"}
                </text>
            </motion.g>

            {/* sparkle burst around the raised card */}
            <motion.g style={{ opacity: sparkles, scale: sparkleScale }}>
                <Sparkle x={548} y={250} r={7} fill="#FFD93D" />
                <Sparkle x={650} y={236} r={6} fill="#00FFA3" />
                <Sparkle x={560} y={330} r={4} fill="#00FFA3" />
                <Sparkle x={648} y={316} r={5} fill="#FFD93D" />
                <Sparkle x={600} y={208} r={6} fill="#FFF3B0" />
                <Sparkle x={572} y={214} r={3.5} fill="#FF6B6B" />
            </motion.g>
        </svg>
    );
}

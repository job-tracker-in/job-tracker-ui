"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";

/**
 * Hero illustration: job cards keep falling into an "Applications" bucket; a person reaches in,
 * lifts out the one gold OFFER card and holds it up. Original SVG artwork, animated with framer-motion.
 *
 * The arm rotates around the shoulder; the offer card rides in the hand and is counter-rotated so it
 * stays upright. Both are driven by one motion value, so they can never drift out of sync.
 */

const CYCLE = 7; // seconds per pick-up loop

// Arm angle in degrees (0 = hanging straight down, positive = towards the bucket / up)
const ARM_KEYS = [15, 15, 62, 62, 165, 165, 15];
const ARM_TIMES = [0, 0.32, 0.45, 0.53, 0.66, 0.9, 1];
// Offer card: appears when the hand is in the bucket, hides as the arm drops back
const CARD_KEYS = [0, 0, 1, 1, 0, 0];
const CARD_TIMES = [0, 0.47, 0.5, 0.9, 0.95, 1];

const SHOULDER = { x: 318, y: 262 };
const ARM_LENGTH = 70;

// Fictional falling cards: x position, status accent, timing
const falling = [
    { x: 122, accent: "#FBBF24", delay: 0, rot: -14 },
    { x: 200, accent: "#60A5FA", delay: 0.55, rot: 10 },
    { x: 160, accent: "#FB7185", delay: 1.1, rot: -6 },
    { x: 228, accent: "#94A3B8", delay: 1.65, rot: 16 },
    { x: 140, accent: "#FBBF24", delay: 2.2, rot: 8 },
    { x: 186, accent: "#60A5FA", delay: 2.75, rot: -12 },
];

function JobCard({ accent }: { accent: string }) {
    // 44 × 30 card centred on (0, 0)
    return (
        <g>
            <rect x={-22} y={-15} width={44} height={30} rx={5} fill="#0F1535" stroke="#8B92B0" strokeOpacity={0.35} />
            <rect x={-22} y={-15} width={4} height={30} rx={2} fill={accent} />
            <rect x={-13} y={-9} width={8} height={7} rx={1.5} fill={accent} opacity={0.85} />
            <rect x={-2} y={-8} width={18} height={3} rx={1.5} fill="#E8F0FF" opacity={0.7} />
            <rect x={-13} y={2} width={28} height={3} rx={1.5} fill="#8B92B0" opacity={0.5} />
            <rect x={-13} y={8} width={20} height={3} rx={1.5} fill="#8B92B0" opacity={0.35} />
        </g>
    );
}

function OfferCard() {
    // 84 × 42 gold card centred on (0, 0)
    return (
        <g>
            <rect x={-42} y={-21} width={84} height={42} rx={7} fill="url(#offer-gold)" stroke="#FFF3B0" strokeWidth={1.5} />
            <circle cx={-26} cy={0} r={9} fill="#0A0E27" />
            <path d="M-30.5 0.5 L-27 4 L-21 -3.5" fill="none" stroke="#00FFA3" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            <text x={9} y={4.5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#0A0E27" letterSpacing={1}>
                OFFER
            </text>
        </g>
    );
}

export function HeroOfferScene() {
    const reduceMotion = useReducedMotion();
    const arm = useMotionValue(reduceMotion ? 165 : 15);
    const cardOpacity = useMotionValue(reduceMotion ? 1 : 0);
    const armRef = useRef<SVGGElement>(null);
    const cardRef = useRef<SVGGElement>(null);

    // Write the SVG transform attribute directly: rotation happens around the group's own origin (the shoulder)
    useEffect(() => {
        const apply = (deg: number) => {
            armRef.current?.setAttribute("transform", `rotate(${deg})`);
            // hand sits at (0, ARM_LENGTH) inside the arm; counter-rotate so the card stays level
            cardRef.current?.setAttribute("transform", `translate(0 ${ARM_LENGTH + 10}) rotate(${-deg})`);
        };
        apply(arm.get());
        const unsubArm = arm.on("change", apply);
        const unsubCard = cardOpacity.on("change", (v) => cardRef.current?.setAttribute("opacity", String(v)));
        cardRef.current?.setAttribute("opacity", String(cardOpacity.get()));

        if (reduceMotion) return () => { unsubArm(); unsubCard(); };

        const a = animate(arm, ARM_KEYS, { duration: CYCLE, times: ARM_TIMES, ease: "easeInOut", repeat: Infinity });
        const c = animate(cardOpacity, CARD_KEYS, { duration: CYCLE, times: CARD_TIMES, repeat: Infinity });
        return () => { a.stop(); c.stop(); unsubArm(); unsubCard(); };
    }, [arm, cardOpacity, reduceMotion]);

    // Sparkles + glow while the offer is held up
    const celebrate = reduceMotion
        ? { opacity: 1 }
        : {
              opacity: [0, 0, 1, 1, 0, 0],
              transition: { duration: CYCLE, times: [0, 0.64, 0.7, 0.85, 0.9, 1], repeat: Infinity },
          };

    return (
        <svg
            viewBox="0 0 480 420"
            className="w-full h-auto"
            role="img"
            aria-label="Illustration: job applications fall into a bucket and a person picks out the one card marked Offer"
        >
            <defs>
                <linearGradient id="offer-gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFE66D" />
                    <stop offset="100%" stopColor="#FFB800" />
                </linearGradient>
                <linearGradient id="bucket-body" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0E1433" />
                    <stop offset="100%" stopColor="#070B1F" />
                </linearGradient>
                <radialGradient id="offer-glow">
                    <stop offset="0%" stopColor="#FFD93D" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#FFD93D" stopOpacity={0} />
                </radialGradient>
            </defs>

            {/* Ground shadows */}
            <ellipse cx={180} cy={378} rx={92} ry={9} fill="#00FFA3" opacity={0.08} />
            <ellipse cx={334} cy={379} rx={40} ry={6} fill="#000" opacity={0.35} />

            {/* Back of the bucket rim */}
            <ellipse cx={180} cy={270} rx={86} ry={11} fill="#050816" stroke="#00FFA3" strokeOpacity={0.5} strokeWidth={2} />

            {/* Cards already in the bucket, peeking over the rim */}
            <g opacity={0.9}>
                <g transform="translate(150 266) rotate(-18)"><JobCard accent="#FBBF24" /></g>
                <g transform="translate(206 264) rotate(14)"><JobCard accent="#60A5FA" /></g>
                <g transform="translate(178 262) rotate(-4)"><JobCard accent="#FB7185" /></g>
            </g>

            {/* Falling applications (vanish behind the bucket front) */}
            {falling.map((card, i) => (
                <motion.g
                    key={i}
                    initial={{ y: -40, opacity: 0 }}
                    animate={
                        reduceMotion
                            ? { y: 120 + i * 18, opacity: 0.9 }
                            : { y: [-40, 300], opacity: [0, 1, 1, 1], rotate: [card.rot, -card.rot] }
                    }
                    transition={
                        reduceMotion
                            ? { duration: 0 }
                            : { duration: 2.4, delay: card.delay, ease: "easeIn", repeat: Infinity, repeatDelay: 0.9 }
                    }
                    style={{ x: card.x }}
                >
                    <JobCard accent={card.accent} />
                </motion.g>
            ))}

            {/* The person */}
            <g>
                {/* Legs */}
                <rect x={318} y={318} width={11} height={58} rx={5} fill="#1E2A5A" />
                <rect x={334} y={318} width={11} height={58} rx={5} fill="#1E2A5A" />
                <rect x={312} y={370} width={20} height={8} rx={4} fill="#0A0E27" />
                <rect x={334} y={370} width={20} height={8} rx={4} fill="#0A0E27" />
                {/* Back arm (resting) */}
                <rect x={344} y={258} width={11} height={56} rx={5.5} fill="#00C985" transform="rotate(-8 349 262)" />
                {/* Torso */}
                <rect x={309} y={248} width={46} height={78} rx={16} fill="#00FFA3" />
                <rect x={325} y={248} width={14} height={9} rx={3} fill="#00C985" />
                {/* Head */}
                <rect x={326} y={238} width={12} height={12} rx={4} fill="#D9A066" />
                <circle cx={332} cy={222} r={20} fill="#E0AC69" />
                <path d="M312 220 C312 200 352 196 352 216 C346 208 330 206 318 214 Z" fill="#1A1A2E" />
                {/* Face looks towards the bucket */}
                <circle cx={322} cy={224} r={2} fill="#1A1A2E" />
                <circle cx={331} cy={224} r={2} fill="#1A1A2E" />
                <path d="M321 232 Q326 236 331 232" fill="none" stroke="#1A1A2E" strokeWidth={1.8} strokeLinecap="round" />

                {/* Reaching arm: rotates around the shoulder, offer card rides in the hand */}
                <g transform={`translate(${SHOULDER.x} ${SHOULDER.y})`}>
                    <g ref={armRef}>
                        <rect x={-6} y={-4} width={12} height={ARM_LENGTH + 2} rx={6} fill="#00E096" />
                        <circle cx={0} cy={ARM_LENGTH} r={7} fill="#E0AC69" />
                        <g ref={cardRef} opacity={0}>
                            <circle r={48} fill="url(#offer-glow)" />
                            <OfferCard />
                        </g>
                    </g>
                </g>
            </g>

            {/* Bucket front (drawn after the arm so the hand dips inside) */}
            <path d="M94 270 L266 270 L246 372 Q180 382 114 372 Z" fill="url(#bucket-body)" stroke="#00FFA3" strokeWidth={2} />
            <path d="M94 270 Q180 292 266 270" fill="none" stroke="#00FFA3" strokeWidth={2} />
            <path d="M102 300 Q180 318 258 300" fill="none" stroke="#00FFA3" strokeOpacity={0.25} strokeWidth={1.5} />
            <text x={180} y={338} textAnchor="middle" fontSize={13} fontWeight={800} letterSpacing={3} fill="#00FFA3">
                APPLICATIONS
            </text>
            <text x={180} y={356} textAnchor="middle" fontSize={10} letterSpacing={2} fill="#8B92B0">
                so many…
            </text>

            {/* Celebration around the raised offer (hand is near 300,194 when raised) */}
            <motion.g initial={{ opacity: 0 }} animate={celebrate}>
                {[
                    [262, 150, 6, "#FFD93D"], [340, 152, 5, "#00FFA3"], [250, 196, 4, "#00FFA3"],
                    [350, 190, 4, "#FFD93D"], [300, 128, 5, "#FFF3B0"], [276, 136, 3, "#FF6B6B"],
                ].map(([cx, cy, r, fill], i) => (
                    <path
                        key={i}
                        d={`M${cx} ${+cy - +r * 2} L${+cx + +r * 0.5} ${+cy - +r * 0.5} L${+cx + +r * 2} ${cy} L${+cx + +r * 0.5} ${+cy + +r * 0.5} L${cx} ${+cy + +r * 2} L${+cx - +r * 0.5} ${+cy + +r * 0.5} L${+cx - +r * 2} ${cy} L${+cx - +r * 0.5} ${+cy - +r * 0.5} Z`}
                        fill={fill as string}
                    />
                ))}
                <text x={300} y={112} textAnchor="middle" fontSize={15} fontWeight={800} fill="#FFD93D" letterSpacing={1}>
                    The one!
                </text>
            </motion.g>
        </svg>
    );
}

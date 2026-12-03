/**
 * Scroll timeline for the landing story (0 = top of the story section, 1 = its end).
 * Every animated part reads its keyframes from here so the chapters stay in sync.
 */

/** Visible window of the scene drawing (SVG viewBox); the HTML offer letter uses the same frame. */
export const VB = { x: 250, y: 140, w: 600, h: 520 };

export const T = {
    heroOut: [-0.01, 0, 0.035, 0.075] as const,
    featStart: 0.085,
    featSpan: 0.07, // 7 features → 0.085 … 0.575
    think: [0.585, 0.6, 0.69, 0.705] as const,
    pick: [0.71, 0.725, 0.8, 0.812] as const,
    handoff: 0.815, // card leaves the hand, the HTML letter takes over
    fly: [0.815, 0.9] as const,
    flip: [0.845, 0.895] as const,
    offerText: [0.86, 0.9] as const,
    celebrate: [0.885, 1] as const,
};

export function featureWindow(k: number): [number, number, number, number] {
    const s = T.featStart + k * T.featSpan;
    return [s, s + 0.018, s + 0.052, s + T.featSpan];
}

/** Where the picked card sits (card centre, viewBox units) when the arm is fully raised. */
export const HAND_CARD = { x: 597, y: 287, w: 60, h: 78 };
/** Width of the HTML letter at scale 1, in viewBox units (it is 36% of the scene width). */
export const LETTER_W = 0.36 * VB.w;

/** Arm pose keyframes: upper arm and forearm angles, body lean (degrees). Solved with 2-joint IK. */
export const ARM = {
    p:    [0, 0.575, 0.61, 0.7, 0.725, 0.75, 0.765, 0.81, 1],
    t1:   [8, 8, -58.7, -58.7, 40, 130.6, 130.6, 160, 160],
    t2:   [-4, -4, -148.3, -148.3, -40, -60.8, -60.8, -10, -10],
    lean: [0, 0, 0, 0, -5, -10, -10, 0, 0],
};

/** Deterministic pseudo-random numbers, so server and client render the same scene. */
export function seeded(seed: number) {
    let a = seed;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

import type { Transition, Variants } from "framer-motion";

/**
 * Shared motion tokens so every animation in the app has the same rhythm.
 * Exits are ~60–70% of the matching enter duration so closing feels responsive.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user"> in Providers.
 */
export const duration = {
    fast: 0.15,
    base: 0.22,
    slow: 0.32,
} as const;

export const ease = {
    // Decelerate when arriving, accelerate when leaving
    out: [0.16, 1, 0.3, 1],
    in: [0.4, 0, 1, 1],
} as const;

export const spring: Transition = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 };

export const backdrop: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: duration.base, ease: ease.out } },
    exit: { opacity: 0, transition: { duration: duration.fast, ease: ease.in } },
};

export const dialog: Variants = {
    hidden: { opacity: 0, scale: 0.96, y: 12 },
    visible: { opacity: 1, scale: 1, y: 0, transition: spring },
    exit: { opacity: 0, scale: 0.97, y: 8, transition: { duration: duration.fast, ease: ease.in } },
};

/** Cards and list items entering/leaving a list */
export const listItem: Variants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } },
    exit: { opacity: 0, scale: 0.96, transition: { duration: duration.fast, ease: ease.in } },
};

/** Page sections fading up on first render */
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
};

/** Parent that staggers its children by 40 ms */
export const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } },
};

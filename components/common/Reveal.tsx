"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { duration, ease } from "@/lib/motion";

interface RevealProps extends HTMLMotionProps<"div"> {
    /** Seconds to wait after the element scrolls into view */
    delay?: number;
    /** Distance in px the element rises while fading in */
    y?: number;
}

/** Fades and lifts its content in once, the first time it scrolls into view. */
export function Reveal({ delay = 0, y = 24, children, ...props }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: duration.slow * 1.6, ease: ease.out, delay }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

/** Container whose <RevealItem> children appear one after another (60 ms apart). */
export function RevealGroup({ children, ...props }: HTMLMotionProps<"div">) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function RevealItem({ children, ...props }: HTMLMotionProps<"div">) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: duration.slow * 1.6, ease: ease.out } },
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

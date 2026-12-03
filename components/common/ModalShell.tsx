"use client";

import { AnimatePresence, motion } from "framer-motion";
import { backdrop, dialog } from "@/lib/motion";

interface ModalShellProps {
    open: boolean;
    /** Classes of the white panel (size, padding, radius) — each modal keeps its own look */
    panelClassName: string;
    /** id of the element that names the dialog, for screen readers */
    labelledBy?: string;
    backdropClassName?: string;
    children: React.ReactNode;
}

/**
 * Animated backdrop + dialog panel. Stays mounted while closing so the exit animation can play;
 * AnimatePresence keeps the last rendered content on screen until it finishes.
 */
export default function ModalShell({
                                       open,
                                       panelClassName,
                                       labelledBy,
                                       backdropClassName = "p-4",
                                       children,
                                   }: ModalShellProps) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    key="modal-backdrop"
                    className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 ${backdropClassName}`}
                    variants={backdrop}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={labelledBy}
                        className={panelClassName}
                        variants={dialog}
                    >
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

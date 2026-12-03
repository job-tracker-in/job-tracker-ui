"use client";

import { SessionProvider } from "next-auth/react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/app/contexts/ThemeContext";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider>
            <ThemeProvider>
                {/* "user": honour the OS "reduce motion" setting for every framer-motion animation */}
                <MotionConfig reducedMotion="user">
                    {children}
                </MotionConfig>
            </ThemeProvider>
        </SessionProvider>
    );
}

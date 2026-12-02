"use client";

import { signOut } from "next-auth/react";
import { useEffect } from "react";

export default function SignedOutPage() {
    useEffect(() => {
        signOut({ callbackUrl: '/login' })
    }, [])

    return (
        <div className="h-screen flex items-center justify-center">
            <p className="text-gray-700">Signing you out…</p>
        </div>
    )
}

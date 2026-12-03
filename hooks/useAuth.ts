"use client";

import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export const useAuth = () => {
    const { data: session, status, update } = useSession()
    const router = useRouter()

    // Re-read the session every 5 minutes; the server refreshes the Keycloak token when it is near expiry
    useEffect(() => {
        const interval = setInterval(() => update(), 5 * 60 * 1000)
        return () => clearInterval(interval)
    }, [update])

    // Refresh token expired or revoked: sign out locally and start over
    useEffect(() => {
        if (session?.error === 'RefreshAccessTokenError') {
            signOut({ callbackUrl: '/login' })
        }
    }, [session?.error])

    useEffect(() => {
        if (status === 'unauthenticated') router.replace('/login')
    }, [status, router])

    const handleLogout = async () => {
        // signOut's server event also ends the Keycloak session (see lib/auth.ts)
        await signOut({ callbackUrl: '/login' })
    }

    return {
        session,
        status,
        handleLogout,
        isLoading: status === 'loading',
        isAuthenticated: status === 'authenticated',
        accessToken: session?.accessToken ?? null,
    }
}

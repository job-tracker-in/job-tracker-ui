import type { NextAuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import KeycloakProvider from "next-auth/providers/keycloak";

const issuer = process.env.KEYCLOAK_ISSUER!;
const clientId = process.env.KEYCLOAK_CLIENT_ID!;
const clientSecret = process.env.KEYCLOAK_CLIENT_SECRET!;

/** Exchanges the refresh token for a new access token. On failure the session carries an error and the UI signs out. */
async function refreshAccessToken(token: JWT): Promise<JWT> {
    try {
        const response = await fetch(`${issuer}/protocol/openid-connect/token`, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: "refresh_token",
                refresh_token: token.refreshToken as string,
            }),
        });
        const refreshed = await response.json();
        if (!response.ok) throw refreshed;

        return {
            ...token,
            accessToken: refreshed.access_token,
            accessTokenExpires: Date.now() + refreshed.expires_in * 1000,
            refreshToken: refreshed.refresh_token ?? token.refreshToken,
            idToken: refreshed.id_token ?? token.idToken,
            error: undefined,
        };
    } catch (error) {
        console.error("Error refreshing access token", error);
        return { ...token, error: "RefreshAccessTokenError" };
    }
}

export const authOptions: NextAuthOptions = {
    providers: [
        KeycloakProvider({
            clientId,
            clientSecret,
            issuer,
            checks: ["pkce", "state"],
        }),
    ],
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days (Keycloak's SSO session max is also 30 days)
    },
    pages: {
        signIn: "/login",
    },
    callbacks: {
        async jwt({ token, account }) {
            // First sign-in: keep Keycloak's tokens in the encrypted session cookie
            if (account) {
                return {
                    ...token,
                    accessToken: account.access_token,
                    refreshToken: account.refresh_token,
                    idToken: account.id_token,
                    accessTokenExpires: (account.expires_at ?? 0) * 1000,
                };
            }
            // Refresh 30 s early so callers never get a token that expires in flight
            if (Date.now() < (token.accessTokenExpires as number) - 30_000) {
                return token;
            }
            return refreshAccessToken(token);
        },
        async session({ session, token }) {
            // /api/auth/session returns this object; the Chrome extension reads accessToken from it
            session.accessToken = token.accessToken;
            session.error = token.error;
            session.user = { ...session.user, id: token.sub as string };
            return session;
        },
    },
    events: {
        // End the Keycloak session too, so the next login does not silently reuse it
        async signOut({ token }) {
            if (!token?.refreshToken) return;
            try {
                await fetch(`${issuer}/protocol/openid-connect/logout`, {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams({
                        client_id: clientId,
                        client_secret: clientSecret,
                        refresh_token: token.refreshToken as string,
                    }),
                });
            } catch (error) {
                console.error("Error ending Keycloak session", error);
            }
        },
    },
};

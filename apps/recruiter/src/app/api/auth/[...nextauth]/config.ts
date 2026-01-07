import type { NextAuthConfig } from 'next-auth';
import type { User } from 'next-auth';
import { CredentialsSignin } from 'next-auth';
import type { JWT } from 'next-auth/jwt';
import Credentials from 'next-auth/providers/credentials';

import { isApiError } from '@/_lib/utils';
import * as AuthService from '@/services/auth/auth.service';
import { AuthErrorCode } from '@/types/auth-error';

export class InvalidCredentialsError extends CredentialsSignin {
    code = AuthErrorCode.INVALID_CREDENTIALS;
}

export class EmailExistsError extends CredentialsSignin {
    code = AuthErrorCode.EMAIL_EXISTS;
}

declare module 'next-auth/jwt' {
    interface JWT {
        accessToken?: string;
        accessTokenExpiresAt?: number;
        email?: string;
        sub?: string;
    }
}

declare module 'next-auth' {
    interface Session {
        accessToken?: string;
        user: { id: string; email: string; emailVerified: null };
    }
}

function toEpochMs(iso?: string) {
    const t = iso ? Date.parse(iso) : NaN;

    // eslint-disable-next-line no-undefined
    return Number.isFinite(t) ? t : undefined;
}

const REFRESH_SKEW_MS = 60_000;

const authConfig: NextAuthConfig = {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    secret: process.env.AUTH_SECRET,
    trustHost: true,
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    debug: process.env.NODE_ENV === 'development',
    providers: [
        Credentials({
            name: 'Credentials',
            // Add hidden “mode” and “name” so we can pass them programmatically from the client.
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
                mode: { label: 'Mode', type: 'text' },
                name: { label: 'Name', type: 'text' },
            },
            async authorize(raw): Promise<User | null> {
                const email = (raw?.email as string | undefined)?.trim() ?? '';
                const password = (raw?.password as string | undefined) ?? '';
                const mode = (raw?.mode as string | undefined) ?? 'signin';
                const name = (raw?.name as string | undefined)?.trim();

                if (!email || !password) return null;

                // Dev mock path
                if (process.env.NEXT_PUBLIC_API_MOCK === 'true') {
                    const u: User & { accessToken?: string; accessTokenExpiresAt?: string } = {
                        id: 'mock-user-hash',
                        email,
                        emailVerified: null,
                        accessToken: 'mock-token',
                        accessTokenExpiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
                    };

                    return u;
                }

                // If “signup”, register first, then proceed as a normal login.
                if (mode === 'signup') {
                    // Upstream register expects { name, email, password }
                    if (!name) return null;
                    try {
                        await AuthService.register({ name, email, password });
                    } catch (error) {
                        if (isApiError(error)) {
                            if (error.status === 406) {
                                throw new EmailExistsError();
                            }

                            const customError = new CredentialsSignin();
                            customError.code = error.message;
                            throw customError;
                        }

                        throw new CredentialsSignin();
                    }
                }

                try {
                    const data = await AuthService.login({ email, password });
                    const u: User & { accessToken?: string; accessTokenExpiresAt?: string } = {
                        id: data.user_hash ?? email,
                        email,
                        emailVerified: null,
                        accessToken: data.token,
                        accessTokenExpiresAt: data.expires,
                    };

                    return u;
                } catch (error) {
                    if (isApiError(error)) {
                        if (error.status === 404 || error.status === 401) {
                            throw new InvalidCredentialsError();
                        }

                        const customError = new CredentialsSignin();
                        customError.code = error.message;
                        throw customError;
                    }
                    throw new CredentialsSignin();
                }
            },
        }),
    ],

    session: {
        strategy: 'jwt',
        maxAge: 60 * 60 * 8,
    },

    callbacks: {
        async jwt({ token, user, trigger, session }): Promise<JWT> {
            if (user) {
                const u = user as User & { accessToken?: string; accessTokenExpiresAt?: string };
                token.email = u.email!;
                token.sub = token.sub ?? u.id;
                if (u.accessToken) token.accessToken = u.accessToken;
                if (u.accessTokenExpiresAt) token.accessTokenExpiresAt = toEpochMs(u.accessTokenExpiresAt);

                return token;
            }

            const exp = token.accessTokenExpiresAt ?? 0;
            if (!exp || exp - REFRESH_SKEW_MS <= Date.now()) {
                try {
                    if (token.accessToken) {
                        const refreshed = await AuthService.validateToken(true, token.accessToken);
                        token.accessToken = refreshed.token;
                        token.accessTokenExpiresAt = toEpochMs(refreshed.expires);
                        token.sub = refreshed.user_hash ?? token.sub;
                    }
                } catch {
                    delete token.accessToken;
                    delete token.accessTokenExpiresAt;
                }
            }

            if (trigger === 'update' && session?.user?.email) {
                token.email = session.user.email;
            }

            return token;
        },
        async redirect({ url, baseUrl }) {
            // eslint-disable-next-line turbo/no-undeclared-env-vars
            const baseUrlNext = process.env.APP_BASE_URL || baseUrl;
            if (url.startsWith('/')) {
                return `${baseUrlNext}${url}`;
            }

            if (new URL(url).origin === new URL(baseUrlNext).origin) {
                return url;
            }

            return baseUrlNext;
        },
        async session({ session, token }) {
            session.user = {
                id: token.sub ?? '',
                email: token.email ?? '',
                emailVerified: null,
            };
            if (token.accessToken) session.accessToken = token.accessToken;

            return session;
        },
    },

    pages: {
        signIn: '/login',
        newUser: '/register',
        signOut: '/login',
    },
};

export default authConfig;

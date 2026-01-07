'use client';

import { useSession } from 'next-auth/react';
import { signIn, signOut } from 'next-auth/react';

import { useMutation, useQuery } from '@tanstack/react-query';

import { AuthErrorCode } from '@/types/auth-error';

import { CheckUserByEmailRequest, CheckUserByEmailResponse, UpdateUserPassResponse } from '../_types/auth';

const BASE_URL = '/api/auth';

export function useLogin() {
    return useMutation({
        mutationKey: ['auth', 'login'],
        mutationFn: async (vars: { email: string; password: string }) => {
            const res = await signIn('credentials', {
                redirect: false,
                email: vars.email,
                password: vars.password,
            });

            if (res?.error) {
                const errorMessage = getAuthErrorMessage(res.code);
                throw new Error(errorMessage);
            }

            return { ok: true } as const;
        },
    });
}

// The register mutation required in order to work with the candidate API specs (the one we're using for now)
// REGISTER → handled fully by NextAuth (server) via mode: 'signup'
export function useRegister() {
    return useMutation({
        mutationKey: ['auth', 'register'],
        mutationFn: async (vars: {
            firstName: string;
            lastName: string;
            displayName: string; // kept for UI but not sent upstream businessName or individual name
            email: string;
            password: string;
        }) => {
            const name = `${vars.firstName.trim()} ${vars.lastName.trim()}`.trim();

            const res = await signIn('credentials', {
                redirect: false,
                mode: 'signup',
                name, // upstream register uses `name`
                email: vars.email.trim(),
                password: vars.password,
            });

            if (res?.error) {
                const errorMessage = getAuthErrorMessage(res.code);
                throw new Error(errorMessage);
            }

            return { ok: true } as const;
        },
    });
}

export function useLogout() {
    const currentUrl = window.location.origin;

    return useMutation({
        mutationKey: ['auth', 'logout'],
        mutationFn: async () => {
            await signOut({ redirect: true, redirectTo: `${currentUrl}/login` });
        },
    });
}

export function useResetPassword() {
    const { data: session } = useSession();
    const { accessToken, user } = session ?? {};

    return useMutation({
        mutationKey: ['auth', 'reset-password', user?.id],
        mutationFn: async ({ newPass, userHash }: { newPass: string; userHash?: string }) => {
            const body = JSON.stringify({ password: newPass });
            const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` };

            const res = await fetch(`${BASE_URL}/reset-password/${userHash ?? user?.id}`, {
                method: 'POST',
                headers: headers,
                body: body,
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to block organisation');

            return data as UpdateUserPassResponse;
        },
    });
}

export const AUTH_ERROR_MESSAGES: Record<AuthErrorCode, string> = {
    [AuthErrorCode.INVALID_CREDENTIALS]: 'The email or password you entered is incorrect',
    [AuthErrorCode.EMAIL_EXISTS]: 'This email is already registered. Try logging in instead',
};

export function getAuthErrorMessage(code?: AuthErrorCode | string): string {
    return AUTH_ERROR_MESSAGES[code as AuthErrorCode] || 'Authentication failed. Please try again';
}

export function useCheckUserByEmail() {
    return useMutation({
        mutationKey: ['auth', 'check-user-by-email'],
        mutationFn: async ({ email }: CheckUserByEmailRequest) => {
            const body = JSON.stringify({ email: email });
            const headers = { 'Content-Type': 'application/json' };

            const res = await fetch(`${BASE_URL}/check-user-by-email`, {
                method: 'POST',
                headers: headers,
                body: body,
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to get user by email');

            return data as CheckUserByEmailResponse;
        },
    });
}

export function useForgotPassword() {
    return useMutation({
        mutationKey: ['auth', 'forgot-password'],
        mutationFn: async ({ email }: { email: string }) => {
            const body = JSON.stringify({ email });
            const headers = { 'Content-Type': 'application/json' };

            const res = await fetch(`${BASE_URL}/forgot-password`, {
                method: 'POST',
                headers: headers,
                body: body,
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error ?? 'Failed to send forgot password request');

            return data;
        },
    });
}

export function useValidTokenRequest() {
    const { data: session } = useSession();
    const { accessToken } = session ?? {};

    return useQuery({
        queryKey: ['auth', 'valid-token'],
        queryFn: async () => {
            const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` };

            const res = await fetch(`${BASE_URL}/valid`, {
                method: 'GET',
                headers: headers,
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to send validate token request');

            return data;
        },
        enabled: false,
    });
}

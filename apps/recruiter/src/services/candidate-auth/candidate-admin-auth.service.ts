import { CACHED_KEYS, appCache } from '@recruiter/node-cache';
import 'server-only';

import { log } from '@/_lib/logger/server-logger';
import { API_STATUSES } from '@/constants/apiStatuses';
import { HTTP_METHODS } from '@/constants/httpMethods';

import {
    AdminCredentials,
    FetchWithAdminTokenOptions,
    FetchWithAdminTokenResponse,
    LoginResponse,
} from '../_types/candidate-auth';
import * as CandidateAuthService from './candidate-auth.service';

function getAdminCredentials(): AdminCredentials {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const email = process.env.CANDIDATE_ADMIN_EMAIL;
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const password = process.env.CANDIDATE_ADMIN_PASSWORD;

    if (!email || !password) {
        throw new Error(
            'CANDIDATE_ADMIN_EMAIL and CANDIDATE_ADMIN_PASSWORD environment variables must be set for admin JWT authentication'
        );
    }

    return { email, password };
}

async function loginAndCache(): Promise<string | null> {
    const { email, password } = getAdminCredentials();

    const loginResponse: LoginResponse = await CandidateAuthService.login({
        email,
        password,
    });

    const adminToken = loginResponse?.token;

    if (!adminToken) return null;

    appCache.set(CACHED_KEYS.ADMIN_TOKEN, adminToken);

    return adminToken;
}

export async function getAdminAuthToken(): Promise<string | null> {
    try {
        const adminToken = appCache.get(CACHED_KEYS.ADMIN_TOKEN);

        if (adminToken && adminToken !== 'undefined') return adminToken as string;

        return await loginAndCache();
    } catch (error) {
        log.error('Failed to get admin auth token', error as Error);

        return null;
    }
}

export async function revalidateAdminAuthToken(currentToken: string): Promise<string | null> {
    try {
        const validationResponse = await CandidateAuthService.validateToken(true, currentToken);
        const updatedToken = validationResponse?.token;

        if (updatedToken !== currentToken) {
            appCache.set(CACHED_KEYS.ADMIN_TOKEN, updatedToken);

            return updatedToken;
        }

        return currentToken;
    } catch (error) {
        log.error('Token validation failed, getting new token', error as Error);

        return await loginAndCache();
    }
}

export async function fetchWithAdminToken(
    url: string,
    token: string,
    options: FetchWithAdminTokenOptions = {}
): Promise<FetchWithAdminTokenResponse> {
    const { method = 'GET', headers = {}, body } = options;

    if (url.startsWith('/')) {
        throw new Error(
            'fetchWithAdminToken requires a complete URL for external service calls. ' +
                'For candidate auth service calls, use CandidateAuthService functions directly.'
        );
    }

    const requestOptions: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            ...headers,
        },
    };

    if (body && HTTP_METHODS.includes(method)) {
        requestOptions.body = body;
    }

    try {
        let response = await fetch(url, requestOptions);

        if (response.status === API_STATUSES.UNAUTHORISED) {
            const updatedToken = await revalidateAdminAuthToken(token);
            response = await fetch(url, {
                ...requestOptions,
                headers: {
                    ...requestOptions.headers,
                    Authorization: `Bearer ${updatedToken}`,
                },
            });
        }

        let responseData;
        const contentType = response.headers.get('content-type');

        if (contentType && contentType.includes('application/json')) {
            responseData = await response.json();
        } else {
            responseData = await response.text();
        }

        return {
            data: responseData,
            status: response.status,
        };
    } catch (error) {
        log.error('fetchWithAdminToken failed', error as Error, { method, url });
        throw error;
    }
}

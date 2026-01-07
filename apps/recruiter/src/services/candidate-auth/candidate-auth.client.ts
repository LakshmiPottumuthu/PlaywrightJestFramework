import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as AuthPaths } from '@/types/auth-openapi';

/**
 * Server-only: returns a cached OpenAPI client for the Candidate Auth service.
 * We resolve API_CANDIDATE_AUTH_SERVICE_URL lazily to avoid throwing during module import.
 *
 * Note: Candidate auth service uses the same OpenAPI spec as the regular auth service.
 */
let cached: ReturnType<typeof createClient<AuthPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_CANDIDATE_AUTH_SERVICE_URL;
    if (!baseUrl) {
        throw new Error(
            'API_CANDIDATE_AUTH_SERVICE_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getCandidateAuthApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<AuthPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

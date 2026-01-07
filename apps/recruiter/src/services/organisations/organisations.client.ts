import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as OrganisationPaths } from '@/types/organisations-openapi';

/**
 * Server-only: returns a cached OpenAPI client for the Location service.
 * We resolve API_ORGANISATIONS_SERVICE_URL lazily to avoid throwing during module import.
 */
let cached: ReturnType<typeof createClient<OrganisationPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_ORGANISATIONS_SERVICE_URL;
    if (!baseUrl) {
        throw new Error(
            'API_ORGANISATIONS_SERVICE_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getOrganisationsApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<OrganisationPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

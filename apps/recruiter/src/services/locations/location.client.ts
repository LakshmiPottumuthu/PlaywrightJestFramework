import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as LocationPaths } from '@/types/location-openapi';

/**
 * Server-only: returns a cached OpenAPI client for the Location service.
 * We resolve API_LOCATION_SERVICE_URL lazily to avoid throwing during module import.
 */
let cached: ReturnType<typeof createClient<LocationPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_LOCATION_SERVICE_URL;
    if (!baseUrl) {
        throw new Error(
            'API_LOCATION_SERVICE_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getLocationApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<LocationPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

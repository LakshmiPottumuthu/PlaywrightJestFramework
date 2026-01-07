import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as FeedPaths } from '@/types/feeds-openapi';

/**
 * Server-only: returns a cached OpenAPI client for the Feeds service.
 * We resolve API_FEEDS_SERVICE_URL lazily to avoid throwing during module import.
 */
let cached: ReturnType<typeof createClient<FeedPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_FEEDS_SERVICE_URL;
    if (!baseUrl) {
        throw new Error(
            'API_FEEDS_SERVICE_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getFeedsApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<FeedPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

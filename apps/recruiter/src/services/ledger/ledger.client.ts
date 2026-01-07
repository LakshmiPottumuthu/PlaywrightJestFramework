import createClient from 'openapi-fetch';

import type { paths as LedgerPaths } from '@/types/ledger-openapi';

/**
 * Server-only: returns a cached OpenAPI client for the Ledger service.
 * We resolve API_LEDGER_SERVICE_URL lazily to avoid throwing during module import.
 */
let cached: ReturnType<typeof createClient<LedgerPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_LEDGER_SERVICE_URL;
    if (!baseUrl) {
        throw new Error(
            'API_LEDGER_SERVICE_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getLedgerApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<LedgerPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as DocumentsPaths } from '@/types/documents-openapi';

let cached: ReturnType<typeof createClient<DocumentsPaths>> | null = null;
let cachedBaseUrl: string | null = null;

/**
 * We resolve API_DOCUMENTS_SERVICE_URL lazily to avoid throwing during module import.
 */
function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_DOCUMENTS_SERVICE_URL;
    if (!baseUrl) {
        throw new Error(
            'API_DOCUMENTS_SERVICE_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getDocumentsApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<DocumentsPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

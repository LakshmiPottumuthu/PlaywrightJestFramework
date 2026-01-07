import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as JobSearchPaths } from '@/types/job-search-openapi';

let cached: ReturnType<typeof createClient<JobSearchPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_JOB_SEARCH_URL;
    if (!baseUrl) {
        throw new Error(
            'API_JOB_SEARCH_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getJobSearchApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<JobSearchPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

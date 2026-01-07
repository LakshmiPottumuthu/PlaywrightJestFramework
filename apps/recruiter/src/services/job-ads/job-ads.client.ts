import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as JobAdsPaths } from '@/types/job-ads-openapi';

let cached: ReturnType<typeof createClient<JobAdsPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_JOB_ADS_URL;
    if (!baseUrl) {
        throw new Error(
            'API_JOB_ADS_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getJobAdsApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<JobAdsPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

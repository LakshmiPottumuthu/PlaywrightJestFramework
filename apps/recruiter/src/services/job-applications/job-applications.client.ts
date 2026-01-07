import createClient from 'openapi-fetch';
import 'server-only';

import type { paths as JobApplicationsPaths } from '@/types/job-applications-openapi';

let cached: ReturnType<typeof createClient<JobApplicationsPaths>> | null = null;
let cachedBaseUrl: string | null = null;

function getBaseUrl(): string {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_JOB_APPLICATIONS_URL;
    if (!baseUrl) {
        throw new Error(
            'API_JOB_APPLICATIONS_URL is not set. Add it to your .env.local (or load it via your dev script) and restart.'
        );
    }

    return baseUrl;
}

export function getJobApplicationsApi() {
    const baseUrl = getBaseUrl();
    if (!cached || cachedBaseUrl !== baseUrl) {
        cached = createClient<JobApplicationsPaths>({ baseUrl });
        cachedBaseUrl = baseUrl;
    }

    return cached;
}

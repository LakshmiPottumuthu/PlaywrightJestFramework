import 'server-only';

import { log } from '@/_lib/logger/server-logger';
import type { paths } from '@/types/job-applications-openapi';

import { fetchWithAdminToken, getAdminAuthToken } from '../candidate-auth/candidate-admin-auth.service';
import { call } from '../http';
import { getJobApplicationsApi } from './job-applications.client';

// Replace once spec is updated in BE
export type FullApplicationResponse = {
    hash: string;
    status: 'submitted' | string;
    candidate_hash: string;
    job_hash: string;
    data: {
        '_force_interaction_done.validate': Record<string, unknown>;
        'application.apiKey': string;
        'application.created_at': string;
        'application.flow': string;
        'application.hash': string;
        'application.state': string;
        'application.updated_at': string;

        'candidate.cover_letter': string;
        'candidate.desired_job_title': string;
        'candidate.education_level': string;
        'candidate.expected_salary': string;
        'candidate.first_name': string;
        'candidate.flag.drivers_license': boolean;
        'candidate.flag.willing_to_relocate': boolean;
        'candidate.flag.willing_to_travel': string;
        'candidate.hash': string;
        'candidate.industries': string[] | null;
        'candidate.job_types': string[];
        'candidate.key_skills': string[] | null;
        'candidate.key_skills_offsite_pull': string;
        'candidate.last_name': string;
        'candidate.latest_job_title': string;
        'candidate.location.city': string;
        'candidate.location.country': string;
        'candidate.location.country_code': string;
        'candidate.location.county': string;
        'candidate.location.full': string;
        'candidate.location.point.lat': number;
        'candidate.location.point.lon': number;
        'candidate.location.postcode': string;
        'candidate.location.state': string;
        'candidate.location.town': string;
        'candidate.name': string;
        'candidate.phone': string;
        'candidate.postcode': string;
        'candidate.resume': string;
        'candidate.town': string;
        'candidate.updated_at': string;
        'candidate.work_experience': string;

        'job.apply.direct.id': string;
        'job.apply.direct.url': string;
        'job.apply.external.url': string;
        'job.apply.questions_url': string;
        'job.apply.token': string;
        'job.apply.type': string;
        'job.apply.url': string;
        'job.catchment_area': string;
        'job.employer': string;
        'job.external.partner.id': string;
        'job.external_id': string;
        'job.hash': string;
        'job.location.canonical': string;
        'job.location.city': string;
        'job.location.country': string;
        'job.location.county': string;
        'job.location.hash': string;
        'job.location.latitude': number;
        'job.location.longitude': number;
        'job.location.name': string;
        'job.location.postcode': string;
        'job.location.state': string;
        'job.poster': number;
        'job.title': string;

        'user.email': string;
        'user.hash': string;
    };
};

export type FullApplication = FullApplicationResponse['data'];

export type Applications = paths['/user/applications']['get']['responses'][200]['content']['application/json'];
export type UserStatistics = paths['/user/stats']['get']['responses'][200]['content']['application/json'];

// Get applications for a specific job using admin token
export async function getApplicationsForJob(jobHash: string): Promise<FullApplicationResponse[]> {
    try {
        const adminToken = await getAdminAuthToken();

        if (!adminToken) {
            log.error('Failed to get admin token for job applications');

            return [];
        }
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        const baseUrl = process.env.API_JOB_APPLICATIONS_URL;
        if (!baseUrl) {
            log.error('API_JOB_APPLICATIONS_URL not configured');

            return [];
        }

        // Use the admin token to fetch applications for the specific job
        const url = `${baseUrl}/user/applications/${jobHash}`;
        const response = await fetchWithAdminToken(url, adminToken, {
            method: 'GET',
        });

        if (response.status === 200 && response.data) {
            // The response should contain an array of applications or a wrapper object
            const data = response.data as { data: unknown };

            const promisedApplications: Promise<FullApplicationResponse>[] = (
                data?.data as FullApplicationResponse[]
            )?.map(async ({ hash }) => getApplication(hash, adminToken));

            const applications = await Promise.all(promisedApplications);

            return applications as FullApplicationResponse[];
        }

        return [];
    } catch (error) {
        log.error('Failed to fetch applications for job', error as Error, { jobHash });

        return [];
    }
}

// Get all applications for the user (using regular auth token, not admin)
export async function getUserApplications(accessToken: string, limit?: number, offset?: number): Promise<Applications> {
    const api = getJobApplicationsApi();
    const headers = { Authorization: `Bearer ${accessToken}` };

    const params: { query?: { limit?: number; offset?: number } } = {};
    // eslint-disable-next-line no-undefined
    if (limit !== undefined || offset !== undefined) {
        params.query = {};
        // eslint-disable-next-line no-undefined
        if (limit !== undefined) params.query.limit = limit;
        // eslint-disable-next-line no-undefined
        if (offset !== undefined) params.query.offset = offset;
    }

    return call(
        api.GET('/user/applications', {
            headers,
            params,
        })
    );
}

// Get a specific application
export async function getApplication(applicationHash: string, accessToken: string): Promise<FullApplicationResponse> {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const baseUrl = process.env.API_JOB_APPLICATIONS_URL;
    const url = `${baseUrl}/applications/${applicationHash}`;
    const response = await fetchWithAdminToken(url, accessToken, {
        method: 'GET',
    });

    return response.data as FullApplicationResponse;
}

// Get user statistics
export async function getUserStatistics(accessToken: string): Promise<UserStatistics> {
    const api = getJobApplicationsApi();
    const headers = { Authorization: `Bearer ${accessToken}` };

    return call(
        api.GET('/user/stats', {
            headers,
        })
    );
}

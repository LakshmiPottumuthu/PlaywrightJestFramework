import 'server-only';

import type { components } from '@/types/job-ads-openapi';

import {
    CreateJobCampaignBody,
    CreateJobPostBody,
    GetCampaignResponse,
    GetJobByHashRequest,
    PublishJobPostPathParams,
    PublishJobPostResponse,
    UpdateCampaignBody,
    UpdateCampaignResponse,
} from '../_types/job-ads';
import type { JobState } from '../_types/job-ads';
import { call } from '../http';
import { getJobAdsApi } from './job-ads.client';

// Actual job data type (for internal use and dashboard service)
export type JobData = components['schemas']['Job'];

interface GetJobsFilters {
    state?: JobState | JobState[];
    account_id?: string;
    posted_from?: string;
    posted_to?: string;
    q?: string;
}

export async function getJobs(accessToken: string, filters?: GetJobsFilters): Promise<JobData[]> {
    try {
        const api = getJobAdsApi();

        const headers = {
            ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
        };

        const queryParams: Record<string, string> = {
            ...(filters?.state && {
                state: Array.isArray(filters.state) ? filters.state.join(',') : filters.state,
            }),
            ...(filters?.account_id && { account_id: filters.account_id }),
            ...(filters?.posted_from && { posted_from: filters.posted_from }),
            ...(filters?.posted_to && { posted_to: filters.posted_to }),
            ...(filters?.q && { q: filters.q }),
        };

        const hasQueryParams = Object.keys(queryParams).length > 0;

        const response = await call(
            api.GET('/jobs', {
                ...(hasQueryParams && { params: { query: queryParams } }),
                headers,
            } as any) // eslint-disable-line @typescript-eslint/no-explicit-any
        );

        // Handle different response formats
        if (Array.isArray(response)) {
            return response as JobData[];
        }

        // Check if response has a jobs array property
        if (response && typeof response === 'object' && 'jobs' in response) {
            const jobsArray = (response as { jobs: unknown }).jobs;
            if (Array.isArray(jobsArray)) {
                return jobsArray as JobData[];
            }
        }

        // Check if response has data property
        if (response && typeof response === 'object' && 'data' in response) {
            const dataArray = (response as { data: unknown }).data;
            if (Array.isArray(dataArray)) {
                return dataArray as JobData[];
            }
        }

        // If single job object, wrap in array
        if (response && typeof response === 'object') {
            return [response as JobData];
        }

        return [];
    } catch (error) {
        console.warn('Failed to fetch jobs from job ads service:', error);

        return [];
    }
}

export async function createJobPost(body: CreateJobPostBody, accessToken: string): Promise<JobData> {
    const api = getJobAdsApi();

    const headers = accessToken ? { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } : [];

    const response = await call(
        api.POST('/jobs', {
            body,
            headers,
        })
    );

    if (response && typeof response === 'object' && 'content' in response) {
        return (response as { content: { 'application/json': JobData } }).content['application/json'];
    }

    return response as JobData;
}

export async function getJob(req: GetJobByHashRequest, accessToken: string): Promise<JobData> {
    const api = getJobAdsApi();

    const headers = {
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    };

    const { jobHash } = req;

    const response = await call(
        api.GET('/jobs/{jobHash}', {
            params: {
                path: { jobHash },
            },
            headers,
        })
    );

    // Extract the job data from the response structure if needed
    if (response && typeof response === 'object' && 'content' in response) {
        return (response as { content: { 'application/json': JobData } }).content['application/json'];
    }

    // If call() already extracted the data, return it directly
    return response as JobData;
}

export async function updateJob(
    jobHash: string,
    body: components['schemas']['UpdateJob'],
    accessToken: string
): Promise<JobData> {
    const api = getJobAdsApi();

    const headers = {
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    };

    const response = await call(
        api.PUT('/jobs/{jobHash}', {
            params: { path: { jobHash } },
            body,
            headers,
        })
    );

    if (response && typeof response === 'object' && 'content' in response) {
        return (response as { content: { 'application/json': JobData } }).content['application/json'];
    }

    return response as JobData;
}

export async function publishJobPost(
    path: PublishJobPostPathParams,
    accessToken: string
): Promise<PublishJobPostResponse> {
    const api = getJobAdsApi();

    const headers = {
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    };

    return call(
        api.POST('/publish/{hash}', {
            params: {
                path,
            },
            headers,
        })
    );
}

// Campaigns

export async function createJobCampaign(body: CreateJobCampaignBody, accessToken?: string) {
    const api = getJobAdsApi();

    const headers = {
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    };

    return call(api.POST('/campaigns', { body, headers }));
}

export async function getCampaign(campaignHash: string, accessToken?: string): Promise<GetCampaignResponse> {
    const api = getJobAdsApi();

    const headers = {
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    };

    return call(
        api.GET(`/campaigns/{campaignHash}`, {
            params: {
                path: { campaignHash },
            },
            headers,
        })
    );
}

export async function updateCampaign(
    campaignHash: string,
    body: UpdateCampaignBody,
    accessToken: string
): Promise<UpdateCampaignResponse> {
    const api = getJobAdsApi();

    const headers = {
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    };

    return call(
        api.PUT(`/campaigns/{campaignHash}`, {
            params: { path: { campaignHash } },
            body,
            headers,
        })
    );
}

import { components } from '@/types/job-ads-openapi';

export const JobStatus = {
    Active: 'Active',
    Paused: 'Paused',
    Expired: 'Expired',
    Draft: 'Draft',
} as const;

export type JobStatusType = (typeof JobStatus)[keyof typeof JobStatus];

export const JobType = {
    Basic: 'Basic',
    Boosted: 'Boosted',
} as const;

export type JobTypeType = (typeof JobType)[keyof typeof JobType];

export const JobSource = {
    Manual: 'Manual',
    Feed: 'Feed',
} as const;

export type JobSourceType = (typeof JobSource)[keyof typeof JobSource];
export interface DashboardJob {
    job_hash: string;
    campaign?: components['schemas']['Campaign'];
    campaign_hash?: string; //  TODO: remove this, just for UI, we take from campaign
    poster_hash?: string;
    title: string;
    description?: string;
    contract: string;
    type: JobTypeType;
    salary?: {
        currency: string;
        period: string;
        min: number;
        max: number;
        display: boolean;
    };
    location: {
        location_hash?: string;
        name: string;
        city: string;
        state: string;
        postcode: string;
        country: string;
        latitude: number;
        longitude: number;
    };
    status: JobStatusType;
    metadata: {
        created: string;
        updated?: string;
        published?: string;
        closed?: string;
    };
    applicantsCount: number;
    budgetUsed: number;
    budgetLimit: number;
    cpa: number | null;
}

export interface DashboardData {
    jobs: DashboardJob[];
    totalApplications: number;
    error?: string;
}

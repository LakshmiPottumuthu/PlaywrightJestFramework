import { DashboardJob, JobStatusType } from './dashboard';

export const CAMPAIGN_TYPE = {
    FEED: 'feed',
    MANUAL: 'manual',
} as const;

export const CAMPAIGN_BUDGET = {
    CPA: 'cpa',
    CPC: 'cpc',
    ORGANIC: 'organic',
    DURATION: 'duration',
} as const;

export const CAMPAIGN_STATE = {
    ACTIVE: 'active',
    PAUSED: 'paused',
    INACTIVE: 'inactive',
    CLOSED: 'closed',
    DRAFT: 'draft',
} as const;

export const CAMPAIGN_PACING = {
    SLOW: 'slow',
    BALANCED: 'balanced',
    FAST: 'fast',
} as const;

export const CAMPAIGN_JOB_REFERENCE = {
    INCLUDE: 'include',
    EXCLUDE: 'exclude',
} as const;

export type CampaignType = (typeof CAMPAIGN_TYPE)[keyof typeof CAMPAIGN_TYPE];

export type CampaignBudgetType = (typeof CAMPAIGN_BUDGET)[keyof typeof CAMPAIGN_BUDGET];

export type CampaignState = (typeof CAMPAIGN_STATE)[keyof typeof CAMPAIGN_STATE];

export type CampaignPacing = (typeof CAMPAIGN_PACING)[keyof typeof CAMPAIGN_PACING];

export type CampaignJobReference = (typeof CAMPAIGN_JOB_REFERENCE)[keyof typeof CAMPAIGN_JOB_REFERENCE];

export interface CampaignItem {
    account_hash: string;
    application_flow: string;
    apply_flow: string;
    auto_pause_threshold?: number;
    auto_pause: boolean;
    avgCost?: number | null;
    budget: {
        bid: number;
        daily_cap?: number;
        range_from?: number;
        range_to?: number;
        source?: string;
        target: number;
        type: CampaignBudgetType;
        value: number;
    };
    boost: {
        paid: number;
        performance: number;
    };
    duration: {
        start: string;
        end: string;
    };
    feed_source: string;
    filter_budget_type?: CampaignBudgetType;
    filter_job_location_type?: CampaignJobReference;
    filter_job_location?: string[];
    filter_job_title_type?: CampaignJobReference;
    filter_job_title?: string[];
    filter_job_type_type?: CampaignJobReference;
    filter_job_type?: string[];
    hash: string;
    jobs: DashboardJob[];
    name: string;
    pacing_strategy: CampaignPacing;
    priority: number;
    state: CampaignState;
    type: string;
}

export interface CampaignsData {
    active: number;
    applications: string;
    budget: string;
    campaigns: CampaignItem[];
    conversion: number;
    spend: string;
    total: number;
}

export type CampaignJob = {
    campaign_hash: string;
    job_hash: string;
    title: string;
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
    state: JobStatusType;
    refID: string;
    posted: string | null;
    applications_count: number;
    bid_value: number;
};

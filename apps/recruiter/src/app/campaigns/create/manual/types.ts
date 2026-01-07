import { JobStatusType } from '@/services/_types/dashboard';

import { CampaignDetails, CostType } from '../types';

export type ManualJobSelection = {
    selectedJobIds: string[];
};

export type ManualFeedJob = {
    hash: string;
    title: string;
    location: {
        hash?: string;
        name: string;
        city: string;
        state: string;
        postcode: string;
        country: string;
        latitude: number;
        longitude: number;
    };
    status: JobStatusType;
    refID: string;
};

export type BidSettingsData = {
    job_hash: string;
    bidValue: number;
};

// step3 types
export type ManualCampaignBudget = {
    totalBudget: number;
    dailyBudget?: number;
    priceModel: CostType;
    bid: number;
    bidSettingsData: BidSettingsData[];
};

export type CreateManualCampaignForm = CampaignDetails & ManualJobSelection & ManualCampaignBudget;

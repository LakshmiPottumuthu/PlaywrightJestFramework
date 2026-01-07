import { CampaignJobReference } from '@/services/_types/campaigns';

import { FEED_OPTIONS, PRICE_MODEL_VARIANTS } from '../_constants';

export type CampaignDetails = {
    name: string;
};

export enum CostFilterOption {
    NO_FILTER = 'no_filter',
    BETWEEN = 'between',
    EXACT = 'exact',
    OUTSIDE = 'outside',
}

export type CostType = (typeof PRICE_MODEL_VARIANTS)[keyof typeof PRICE_MODEL_VARIANTS];

export type LocationType = {
    name: string;
    hash: string;
};
export type JobTitleType = {
    name: string;
    hash: string;
};

export interface CostDetails {
    costType?: CostType;
    filterOption?: CostFilterOption;
    min?: number;
    max?: number;
    exact?: number;
}

export type FeedCampaignCustomizeSelection = {
    jobReferenceOption?: CampaignJobReference;
    location?: LocationType[];
    jobTitleKeywords?: JobTitleType[];
    contractType?: string[];
    costDetails?: CostDetails;
};

export type FeedCampaignBudget = {
    totalBudget: number;
    dailyBudget?: number;
    readonly priceModel?: CostType;
};

export type CreateCampaignForm = CampaignDetails;

export type FeedCampaign = {
    feed: string;
    feedOption: FeedOption;
};

export type CreateFeedCampaignForm = CampaignDetails &
    FeedCampaign &
    FeedCampaignCustomizeSelection &
    FeedCampaignBudget;

export type FeedOption = (typeof FEED_OPTIONS)[keyof typeof FEED_OPTIONS];

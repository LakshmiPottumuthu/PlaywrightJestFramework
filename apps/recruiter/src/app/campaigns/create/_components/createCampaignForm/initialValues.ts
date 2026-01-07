import { FEED_OPTIONS, PRICE_MODEL_VARIANTS } from '../../_constants';
import { CostFilterOption, CreateFeedCampaignForm } from '../../feed/types';
import { CreateManualCampaignForm } from '../../manual/types';
import type { CreateCampaignForm as TCreateCampaignForm } from '../../types';
import { feedOptions } from './_steps/FeedStep2';

const initialValues: TCreateCampaignForm = {
    name: '',
};

export const feedInitialValues: CreateFeedCampaignForm = {
    ...initialValues,
    feed: feedOptions?.[0].value,
    feedOption: FEED_OPTIONS.ENTIRE_FEED,
    jobReferenceOption: 'exclude',
    location: [],
    jobTitleKeywords: [],
    contractType: [],
    costDetails: {
        costType: PRICE_MODEL_VARIANTS.CPA,
        filterOption: CostFilterOption.NO_FILTER,
        min: 0,
        max: 0,
        exact: 0,
    },
    totalBudget: 0,
    dailyBudget: 0,
    priceModel: PRICE_MODEL_VARIANTS.CPA,
};

export const DEFAULT_BID_VALUE = 5;

export const manualInitialValues: CreateManualCampaignForm = {
    ...initialValues,
    selectedJobIds: [],
    totalBudget: 0,
    dailyBudget: 0,
    priceModel: PRICE_MODEL_VARIANTS.CPA,
    bid: DEFAULT_BID_VALUE,
    bidSettingsData: [],
};

import { PRICE_MODEL_VARIANTS } from './_constants';

export type CampaignDetails = {
    name: string;
};

export type CreateCampaignForm = CampaignDetails;

export type CostType = (typeof PRICE_MODEL_VARIANTS)[keyof typeof PRICE_MODEL_VARIANTS];

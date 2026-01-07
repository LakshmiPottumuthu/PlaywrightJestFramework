import { CampaignDetails } from '@/app/campaigns/create/types';

import { DOWNLOAD_TYPES } from './constants';

export type EditCampaignDetailsDialog = { totalBudget?: number; dailyCap?: number } & CampaignDetails;

export type DownloadValueType =
    | typeof DOWNLOAD_TYPES.ENTIRE
    | typeof DOWNLOAD_TYPES.LAST_30_DAYS
    | typeof DOWNLOAD_TYPES.RANGE
    | '';

export type DownloadOption = { value: DownloadValueType; from?: string; to?: string };

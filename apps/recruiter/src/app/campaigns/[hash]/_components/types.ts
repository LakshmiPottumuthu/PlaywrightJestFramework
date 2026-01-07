import { CellContext } from '@tanstack/react-table';

import { CampaignJob } from '@/services/_types/campaigns';

/* eslint-disable  @typescript-eslint/no-explicit-any */
export type CampaignJobsCell = CellContext<CampaignJob, any>;

export const CAMPAIGN_JOBS_COLUMN_KEYS = {
    TITLE: 'title',
    REF: 'ref',
    STATUS: 'state',
    APPLICATIONS: 'applications_count',
    POSTED: 'posted',
    BID: 'bid_value',
} as const;

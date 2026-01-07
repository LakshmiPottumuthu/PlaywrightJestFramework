import { CampaignJob } from '@/services/_types/campaigns';

export interface ManageCampaignJobsFormValues {
    campaignJobs: CampaignJob[];
    draftJobs: CampaignJob[];
    selectedDraftJobIds: string[];
    defaultBid: number;
}

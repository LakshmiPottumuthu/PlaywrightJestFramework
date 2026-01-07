import type { paths } from '@/types/job-ads-openapi';

export type JobState = 'draft' | 'published' | 'archived';

export type CreateJobPostResponse = paths['/jobs']['post']['responses'][201]['content']['application/json'];
export type CreateJobPostBody = paths['/jobs']['post']['requestBody']['content']['application/json'];

export type PublishJobPostResponse = paths['/publish/{hash}']['post']['responses'][200]['content']['application/json'];
export type PublishJobPostPathParams = paths['/publish/{hash}']['post']['parameters']['path'];

export type GetJobByHashRequest = paths['/jobs/{jobHash}']['get']['parameters']['path'];
export type GetJobByHashResponse = paths['/jobs/{jobHash}']['get']['responses'][200]['content']['application/json'];

export type CreateJobCampaignBody = paths['/campaigns']['post']['requestBody']['content']['application/json'];
export type CreateJobCampaignResponse = paths['/campaigns']['post']['responses']['201']['content']['application/json'];

export type GetCampaignResponse =
    paths['/campaigns/{campaignHash}']['get']['responses']['200']['content']['application/json'];

export type UpdateCampaignBody =
    paths['/campaigns/{campaignHash}']['put']['requestBody']['content']['application/json'];
export type UpdateCampaignResponse =
    paths['/campaigns/{campaignHash}']['put']['responses']['200']['content']['application/json'];

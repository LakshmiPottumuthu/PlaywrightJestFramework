import { useRef } from 'react';

import { useSession } from 'next-auth/react';

import { UseQueryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { ManualFeedJob } from '@/app/campaigns/create/manual/types';
import type { components } from '@/types/job-ads-openapi';

import {
    CreateJobCampaignBody,
    CreateJobCampaignResponse,
    CreateJobPostBody,
    CreateJobPostResponse,
    GetCampaignResponse,
    GetJobByHashRequest,
    PublishJobPostPathParams,
    PublishJobPostResponse,
    UpdateCampaignBody,
} from '../_types/job-ads';
import { JobData } from './job-ads.service';

function useCreateBasicJob() {
    const { data: session } = useSession();

    return useMutation<CreateJobPostResponse, Error, CreateJobPostBody>({
        mutationFn: async (body) => {
            const response = await fetch('/api/job-ads', {
                method: 'POST',
                body: JSON.stringify(body),
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to create basic job');
            }

            return response.json();
        },
    });
}

function usePublishJob() {
    const { data: session } = useSession();

    return useMutation<PublishJobPostResponse, Error, PublishJobPostPathParams['hash']>({
        mutationFn: async (hash) => {
            const response = await fetch(`/api/jobs/publish/${hash}`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to publish job');
            }

            return response.json();
        },
    });
}

const useGetJobAdsByHashQuery = ({ jobHash }: GetJobByHashRequest) => {
    const { data: session } = useSession();
    const accessToken = session?.accessToken as string | undefined;

    return useQuery({
        queryKey: ['job-ads-by-hash', { jobHash }],
        enabled: !!jobHash,
        queryFn: async () => {
            const res = await fetch(`/api/job-ads/${jobHash}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken ?? ''}`,
                },
            });

            if (!res.ok) {
                throw new Error('Error fetching job ad by hash');
            }

            const data = await res.json();

            return data;
        },
        select: (data) => ({ ...data, status: data.status as string }),
    });
};

function useCreateJobCampaign() {
    const { data: session } = useSession();

    return useMutation<CreateJobCampaignResponse, Error, CreateJobCampaignBody>({
        mutationFn: async (body) => {
            const response = await fetch('/api/campaigns', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.accessToken ?? ''}` },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.error || 'Failed to create job campaign');
            }

            return response.json();
        },
    });
}

function useGetCampaign(campaignHash: string, options?: UseQueryOptions<GetCampaignResponse>) {
    const { data: session } = useSession();

    return useQuery<GetCampaignResponse, Error>({
        queryKey: ['campaign', campaignHash],
        queryFn: async () => {
            const response = await fetch(`/api/campaigns/${campaignHash}`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.error || 'Failed to fetch campaign');
            }

            return response.json();
        },
        enabled: !!campaignHash,
        ...options,
    });
}

function useGetDraftJobs() {
    const { data: session } = useSession();

    return useQuery({
        queryKey: ['draft-jobs'],
        queryFn: async () => {
            const response = await fetch('/api/job-ads?state=draft', {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch draft jobs');
            }

            return response.json();
        },
        enabled: !!session?.accessToken,
        select: (data: JobData[]): ManualFeedJob[] =>
            data
                .filter((job: JobData) => !job.campaign || (Array.isArray(job.campaign) && job.campaign.length === 0))
                .map((job: JobData) => ({
                    hash: job.hash,
                    title: job.title,
                    location: {
                        hash: job.location?.hash,
                        name: job.location?.name || 'Unknown Location',
                        city: job.location?.city || '',
                        state: job.location?.state || '',
                        postcode: job.location?.postcode || '',
                        country: job.location?.country || '',
                        latitude: job.location?.latitude || 0,
                        longitude: job.location?.longitude || 0,
                    },
                    status: 'Draft',
                    refID: '',
                })),
    });
}

function useUpdateJob() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    const activeMutations = useRef(0); // Needs to ensure invalidateQueries runs only once after all calls complete, preventing multiple refetches (Promise.all())

    return useMutation({
        mutationFn: async ({ jobHash, body }: { jobHash: string; body: components['schemas']['UpdateJob'] }) => {
            activeMutations.current++;

            const response = await fetch(`/api/job-ads/${jobHash}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.error || 'Failed to update job');
            }

            return response.json();
        },
        onSuccess: () => {
            activeMutations.current--;

            if (activeMutations.current === 0) {
                queryClient.invalidateQueries({ queryKey: ['draft-jobs'] });
            }
        },
    });
}

function useUpdateCampaign() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async ({ campaignHash, body }: { campaignHash: string; body: UpdateCampaignBody }) => {
            const res = await fetch(`/api/campaigns/${campaignHash}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error('Failed to update campaign');

            return data;
        },
        onSuccess: (_, { campaignHash }) => {
            queryClient.invalidateQueries({ queryKey: ['campaign', campaignHash] });
            queryClient.invalidateQueries({ queryKey: ['campaigns'] });
        },
    });
}

export {
    useCreateBasicJob,
    usePublishJob,
    useGetJobAdsByHashQuery,
    useGetCampaign,
    useCreateJobCampaign,
    useGetDraftJobs,
    useUpdateJob,
    useUpdateCampaign,
};

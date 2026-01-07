import { useSession } from 'next-auth/react';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
    CreateFeedRequest,
    EvaluationResult,
    FeedListResponse,
    FeedResponse,
    FeedStatus,
    FileEvaluationResult,
    UpdateFeedRequest,
} from '../_types/feeds';

const BASE_URL = '/api/feeds';

export function useFeeds(params?: { account?: string; state?: FeedStatus }, options?: { enabled?: boolean }) {
    const { data: session } = useSession();

    return useQuery({
        queryKey: ['feeds', params],
        queryFn: async () => {
            const query = new URLSearchParams(
                // eslint-disable-next-line no-undefined
                Object.entries(params || {}).filter(([, v]) => v !== undefined)
            ).toString();

            const res = await fetch(`${BASE_URL}${query ? `?${query}` : ''}`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch feeds');

            return data as FeedListResponse;
        },
        enabled: options?.enabled,
    });
}

export function useFeed(feed_hash: string | undefined) {
    const { data: session } = useSession();

    return useQuery({
        queryKey: ['feed', feed_hash],
        enabled: !!feed_hash,
        queryFn: async () => {
            const res = await fetch(`${BASE_URL}/${feed_hash}`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch feed');

            return data as FeedResponse;
        },
    });
}

export function useCreateFeed() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (body: CreateFeedRequest) => {
            const res = await fetch(BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to create feed');

            return data as FeedResponse;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['feeds'] });
        },
    });
}

export function useUpdateFeed() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async ({ feed_hash, body }: { feed_hash: string; body: UpdateFeedRequest }) => {
            const res = await fetch(`${BASE_URL}/${feed_hash}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to update feed');

            return data as FeedResponse;
        },
        onSuccess: (_, { feed_hash }) => {
            queryClient.invalidateQueries({ queryKey: ['feed', feed_hash] });
            queryClient.invalidateQueries({ queryKey: ['feeds'] });
        },
    });
}

export function useDeleteFeed() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (feed_hash: string) => {
            const res = await fetch(`${BASE_URL}/${feed_hash}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error ?? 'Failed to delete feed');
            }

            return null;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['feeds'] });
        },
    });
}

export function useEvaluateFeed() {
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (feed_hash: string) => {
            const res = await fetch(`${BASE_URL}/${feed_hash}/evaluate`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to evaluate feed configuration');

            return data as EvaluationResult;
        },
    });
}

export function useEvaluateFeedFile() {
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (body: { url: string; root_path: string }) => {
            const res = await fetch(`${BASE_URL}/file/evaluate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to evaluate feed file');

            return data as FileEvaluationResult;
        },
    });
}

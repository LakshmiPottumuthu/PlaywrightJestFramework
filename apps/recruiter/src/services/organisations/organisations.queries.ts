import { useSession } from 'next-auth/react';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { CreateOrganisationRequest, Organisation, OrganisationPut, OrganisationStatus } from '../_types/organisations';

const BASE_URL = '/api/organisations';

export function useSearchOrganisations(
    params?: {
        q?: string;
        status?: OrganisationStatus;
        created_from?: string;
        created_to?: string;
        owner?: string;
    },
    options?: { enabled?: boolean }
) {
    const { data: session } = useSession();

    return useQuery({
        queryKey: ['organisations', params],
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
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch organisations');

            return data as { orgs: Organisation[] };
        },
        enabled: options?.enabled,
    });
}

export function useOrganisation(hash: string | undefined) {
    const { data: session } = useSession();

    return useQuery({
        queryKey: ['organisation', hash],
        enabled: !!hash,
        queryFn: async () => {
            const res = await fetch(`${BASE_URL}/${hash}`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch organisation');

            return data as Organisation;
        },
    });
}

export function useCreateOrganisation() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (body: CreateOrganisationRequest) => {
            const res = await fetch(BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to create organisation');

            return data as Organisation;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['organisations'] });
        },
    });
}

export function useUpdateOrganisation() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async ({ hash, body }: { hash: string; body: OrganisationPut }) => {
            const res = await fetch(`${BASE_URL}/${hash}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error('Failed to update organisation');

            return data as Organisation;
        },
        onSuccess: (_, { hash }) => {
            queryClient.invalidateQueries({ queryKey: ['organisation', hash] });
            queryClient.invalidateQueries({ queryKey: ['organisations'] });
        },
    });
}

export function useDeleteOrganisation() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (hash: string) => {
            const res = await fetch(`${BASE_URL}/${hash}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error ?? 'Failed to delete organisation');
            }

            return null;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['organisations'] });
        },
    });
}

export function useBlockOrganisation() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (hash: string) => {
            const res = await fetch(`${BASE_URL}/${hash}/block`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to block organisation');

            return data as Organisation;
        },
        onSuccess: (_, hash) => {
            queryClient.invalidateQueries({ queryKey: ['organisation', hash] });
            queryClient.invalidateQueries({ queryKey: ['organisations'] });
        },
    });
}

export function useVerifyOrganisation() {
    const queryClient = useQueryClient();
    const { data: session } = useSession();

    return useMutation({
        mutationFn: async (hash: string) => {
            const res = await fetch(`${BASE_URL}/${hash}/verify`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to verify organisation');

            return data as Organisation;
        },
        onSuccess: (_, hash) => {
            queryClient.invalidateQueries({ queryKey: ['organisation', hash] });
            queryClient.invalidateQueries({ queryKey: ['organisations'] });
        },
    });
}

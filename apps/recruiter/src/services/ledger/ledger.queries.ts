import { useSession } from 'next-auth/react';

import { UseQueryOptions, useMutation, useQuery } from '@tanstack/react-query';

import {
    CampaignSummaryResponse,
    CreateLedgerRequest,
    CreateLedgerResponse,
    GetLedgerResponse,
    LedgerSummaryResponse,
    RecordLedgerEntryRequest,
    RecordLedgerEntryResponse,
} from '../_types/ledger';

export function useCreateLedger() {
    const { data: session } = useSession();

    return useMutation<CreateLedgerResponse, Error, CreateLedgerRequest>({
        mutationFn: async (body) => {
            const response = await fetch('/api/ledgers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.accessToken ?? ''}` },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                throw new Error('Failed to create ledger');
            }

            return response.json();
        },
    });
}

export function useGetLedger(ledgerHash: string, options?: UseQueryOptions<GetLedgerResponse>) {
    const { data: session } = useSession();

    return useQuery<GetLedgerResponse, Error>({
        queryKey: ['ledger', ledgerHash],
        queryFn: async () => {
            const response = await fetch(`/api/ledgers/${ledgerHash}`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.error || 'Failed to fetch ledger');
            }

            return response.json();
        },
        enabled: !!ledgerHash,
        ...options,
    });
}

export function useGetLedgerSummary(ledgerHash: string, options?: UseQueryOptions<LedgerSummaryResponse>) {
    const { data: session } = useSession();

    return useQuery<LedgerSummaryResponse, Error>({
        queryKey: ['ledger-summary', ledgerHash],
        queryFn: async () => {
            const response = await fetch(`/api/ledgers/${ledgerHash}/summary`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.error || 'Failed to fetch ledger summary');
            }

            return response.json();
        },
        enabled: !!ledgerHash,
        ...options,
    });
}

export function useGetCampaignSummary(
    ledgerHash: string,
    campaignHash: string,
    options?: UseQueryOptions<CampaignSummaryResponse>
) {
    const { data: session } = useSession();

    return useQuery<CampaignSummaryResponse, Error>({
        queryKey: ['campaign-summary', ledgerHash, campaignHash],
        queryFn: async () => {
            const response = await fetch(`/api/ledgers/${ledgerHash}/summary/${campaignHash}`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.error || 'Failed to fetch campaign summary');
            }

            return response.json();
        },
        enabled: !!ledgerHash && !!campaignHash,
        ...options,
    });
}

type RecordLedgerEntryParams = {
    ledgerHash: string;
    body: RecordLedgerEntryRequest;
};

export function useRecordLedgerEntry() {
    const { data: session } = useSession();

    return useMutation<RecordLedgerEntryResponse, Error, RecordLedgerEntryParams>({
        mutationFn: async ({ ledgerHash, body }) => {
            if (!ledgerHash) {
                throw new Error('Invalid ledgerHash provided to recordLedgerEntry');
            }

            const response = await fetch(`/api/ledgers/${ledgerHash}/lineitems`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.error || 'Failed to record ledger entry');
            }

            return response.json();
        },
    });
}

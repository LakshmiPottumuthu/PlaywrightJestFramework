import { paths } from '@/types/ledger-openapi';

export type GetLedgerResponse =
    paths['/ledgers/{ledger_hash}']['get']['responses']['200']['content']['application/json'];

type CreateLedgerPath = '/ledgers';
type CreateLedgerOperation = NonNullable<paths[CreateLedgerPath]['post']>;
export type CreateLedgerRequest = NonNullable<CreateLedgerOperation['requestBody']>['content']['application/json'];
export type CreateLedgerResponse = CreateLedgerOperation['responses']['201']['content']['application/json'];

type RecordLedgerEntryPath = '/ledgers/{ledger_hash}/lineitems';
type RecordLedgerEntryOperation = NonNullable<paths[RecordLedgerEntryPath]['post']>;
// Override the generated type to match the service's actual expectations
export type RecordLedgerEntryRequest = {
    action: 'credit' | 'debit' | 'reserve' | 'release';
    source?: string;
    amount: number;
    actor?: string;
};
export type RecordLedgerEntryResponse = RecordLedgerEntryOperation['responses']['201']['content']['application/json'];

// Ledger Summary Types (based on the OpenAPI spec)
export type LedgerSummaryResponse = {
    jobs_active: number;
    jobs_paused: number;
    jobs_expired: number;
    budget_total: {
        currency: string;
        amount: number;
    };
    budget_spent: {
        currency: string;
        amount: number;
    };
    budget_avg_daily: {
        currency: string;
        amount: number;
    };
    applications: number;
    avg_ctr: number;
    avg_cpa: {
        currency: string;
        amount: number;
    };
};

export type CampaignSummaryResponse = {
    ledger_hash: string;
    campaign_hash: string;
    currency: string;
    summary: {
        total_items: number;
        budget_total: {
            currency: string;
            amount: number;
        };
        budget_remaining: {
            currency: string;
            amount: number;
        };
        earliest?: string;
        latest?: string;
    };
};

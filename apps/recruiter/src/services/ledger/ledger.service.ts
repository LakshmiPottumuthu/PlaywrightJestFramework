import { paths } from '@/types/ledger-openapi';

import {
    CampaignSummaryResponse,
    CreateLedgerRequest,
    CreateLedgerResponse,
    GetLedgerResponse,
    LedgerSummaryResponse,
    RecordLedgerEntryRequest,
    RecordLedgerEntryResponse,
} from '../_types/ledger';
import { call } from '../http';
import { getLedgerApi } from './ledger.client';

/**
 * GET /ledgers/{ledger_hash}
 */

export async function getLedger(ledger_hash: string, accessToken?: string): Promise<GetLedgerResponse> {
    const api = getLedgerApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET(`/ledgers/{ledger_hash}`, {
            params: { path: { ledger_hash } },
            headers,
        })
    );
}

/**
 * GET /ledgers/{ledger_hash}/summary
 */

export async function getLedgerSummary(ledger_hash: string, accessToken?: string): Promise<LedgerSummaryResponse> {
    const api = getLedgerApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET(`/ledgers/{ledger_hash}/summary`, {
            params: { path: { ledger_hash } },
            headers,
        })
    );
}

/**
 * GET /ledgers/{ledger_hash}/summary/{campaign_hash}
 */

export async function getCampaignSummary(
    ledger_hash: string,
    campaign_hash: string,
    accessToken?: string
): Promise<CampaignSummaryResponse> {
    const api = getLedgerApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET(`/ledgers/{ledger_hash}/summary/{campaign_hash}`, {
            params: { path: { ledger_hash, campaign_hash } },
            headers,
        })
    );
}

/**
 * POST /ledgers
 */

export async function createLedger(body: CreateLedgerRequest, accessToken?: string): Promise<CreateLedgerResponse> {
    const api = getLedgerApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.POST(`/ledgers`, {
            body,
            headers,
        })
    );
}

/**
 * POST /ledgers/{ledger_hash}/lineitems
 */

export async function recordLedgerEntry(
    ledger_hash: string,
    body: RecordLedgerEntryRequest,
    accessToken?: string
): Promise<RecordLedgerEntryResponse> {
    const api = getLedgerApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.POST(`/ledgers/{ledger_hash}/lineitems`, {
            params: { path: { ledger_hash } },
            body: body as unknown as NonNullable<
                paths['/ledgers/{ledger_hash}/lineitems']['post']['requestBody']
            >['content']['application/json'],
            headers,
        })
    );
}

import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getCampaignSummary } from '@/services/ledger/ledger.service';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ ledgerHash: string; campaignHash: string }> }
) {
    try {
        const { ledgerHash, campaignHash } = await params;
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        if (!ledgerHash) {
            return NextResponse.json({ error: 'Path parameter "ledgerHash" is required' }, { status: 400 });
        }

        if (!campaignHash) {
            return NextResponse.json({ error: 'Path parameter "campaignHash" is required' }, { status: 400 });
        }

        const summary = await getCampaignSummary(ledgerHash, campaignHash, accessToken ?? '');

        return NextResponse.json(summary);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json(
                { error: error.message, code: error.code, details: error.details },
                { status: error.status }
            );
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

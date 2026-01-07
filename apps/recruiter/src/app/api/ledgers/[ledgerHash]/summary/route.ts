import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getLedgerSummary } from '@/services/ledger/ledger.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ ledgerHash: string }> }) {
    try {
        const { ledgerHash } = await params;
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        if (!ledgerHash) {
            return NextResponse.json({ error: 'Path parameter "ledgerHash" is required' }, { status: 400 });
        }

        const summary = await getLedgerSummary(ledgerHash, accessToken ?? '');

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

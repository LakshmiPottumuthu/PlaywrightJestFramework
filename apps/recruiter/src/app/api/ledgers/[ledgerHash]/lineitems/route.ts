import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { recordLedgerEntry } from '@/services/ledger/ledger.service';

export async function POST(request: NextRequest, { params }: { params: Promise<{ ledgerHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const body = await request.json();
        const { ledgerHash } = await params;
        const result = await recordLedgerEntry(ledgerHash, body, accessToken ?? '');

        return NextResponse.json(result, { status: 201 });
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

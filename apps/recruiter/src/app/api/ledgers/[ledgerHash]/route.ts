import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getLedger } from '@/services/ledger/ledger.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ ledgerHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { ledgerHash } = await params;
        const ledger = await getLedger(ledgerHash, accessToken ?? '');

        return NextResponse.json(ledger);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

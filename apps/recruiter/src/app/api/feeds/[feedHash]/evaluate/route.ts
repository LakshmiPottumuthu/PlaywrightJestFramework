import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { evaluateFeed } from '@/services/feeds/feeds.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ feedHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];
        const { feedHash } = await params;

        if (!feedHash) return NextResponse.json({ error: 'Path parameter "feedHash" is required' }, { status: 400 });

        const evaluation = await evaluateFeed(feedHash, accessToken ?? '');

        return NextResponse.json(evaluation);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

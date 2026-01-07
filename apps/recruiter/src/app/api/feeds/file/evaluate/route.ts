import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { evaluateFeedFile } from '@/services/feeds/feeds.service';

export async function POST(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];
        const body = await request.json();

        if (!body?.url || !body?.root_path) {
            return NextResponse.json({ error: 'Fields "url" and "root_path" are required' }, { status: 400 });
        }

        const result = await evaluateFeedFile(body, accessToken ?? '');

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

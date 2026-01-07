/* eslint-disable no-undefined */
import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { FEED_STATES } from '@/services/_types/feeds';
import { createFeed, listFeeds } from '@/services/feeds/feeds.service';

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { searchParams } = new URL(request.url);
        const account = searchParams.get('account') || undefined;

        const stateValue = searchParams.get('state');
        const state = FEED_STATES.find((s): s is (typeof FEED_STATES)[number] => s === stateValue);

        const results = await listFeeds({ account, state }, accessToken ?? '');

        return NextResponse.json(results);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const body = await request.json();
        const created = await createFeed(body, accessToken ?? '');

        return NextResponse.json(created, { status: 201 });
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

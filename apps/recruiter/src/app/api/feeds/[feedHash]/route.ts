import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { deleteFeed, getFeedByHash, updateFeed } from '@/services/feeds/feeds.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ feedHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];
        const { feedHash } = await params;

        if (!feedHash) return NextResponse.json({ error: 'Path parameter "feedHash" is required' }, { status: 400 });

        const result = await getFeedByHash(feedHash, accessToken ?? '');

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ feedHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];
        const { feedHash } = await params;
        const body = await request.json();

        const updated = await updateFeed(feedHash, body, accessToken ?? '');

        return NextResponse.json(updated);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ feedHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];
        const { feedHash } = await params;

        await deleteFeed(feedHash, accessToken ?? '');

        return NextResponse.json(null, { status: 204 });
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { API_STATUSES } from '@/constants/apiStatuses';
import { getCampaign, updateCampaign } from '@/services/job-ads/job-ads.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ campaignHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { campaignHash } = await params;
        const campaign = await getCampaign(campaignHash, accessToken ?? '');

        return NextResponse.json(campaign);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: API_STATUSES.SERVER_ERROR });
    }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ campaignHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { campaignHash } = await params;

        const body = await request.json();
        const updated = await updateCampaign(campaignHash, body, accessToken ?? '');

        return NextResponse.json(updated);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: API_STATUSES.SERVER_ERROR });
    }
}

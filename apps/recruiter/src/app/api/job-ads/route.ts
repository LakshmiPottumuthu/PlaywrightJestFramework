import { NextRequest, NextResponse } from 'next/server';

import { withHttpMetrics } from '@/_lib/metrics/withHttpMetrics';
import { isApiError } from '@/_lib/utils';
import type { JobState } from '@/services/_types/job-ads';
import { createJobPost, getJobs } from '@/services/job-ads/job-ads.service';

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const searchParams = request.nextUrl.searchParams;
        const state = searchParams.get('state') as JobState | null;
        const accountId = searchParams.get('account_id');
        const q = searchParams.get('q');

        const jobs = await withHttpMetrics(
            () =>
                getJobs(accessToken, {
                    ...(state && { state }),
                    ...(accountId && { account_id: accountId }),
                    ...(q && { q }),
                }),
            {
                method: 'GET',
                serviceName: 'job-ads-service',
                url: '/jobs',
            }
        );

        return NextResponse.json(jobs);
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

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const result = await withHttpMetrics(() => createJobPost(body, accessToken ?? ''), {
            method: 'POST',
            serviceName: 'job-ads-service',
            url: '/jobs',
        });

        return NextResponse.json(result);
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

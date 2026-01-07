import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getJob, updateJob } from '@/services/job-ads/job-ads.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ jobHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { jobHash } = await params;
        if (!jobHash) {
            return NextResponse.json({ error: 'Path parameter "jobHash" is required' }, { status: 400 });
        }

        const results = await getJob({ jobHash }, accessToken ?? '');

        return NextResponse.json(results);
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

export async function PUT(request: NextRequest, { params }: { params: Promise<{ jobHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { jobHash } = await params;
        if (!jobHash) {
            return NextResponse.json({ error: 'Path parameter "jobHash" is required' }, { status: 400 });
        }

        const body = await request.json();
        const updated = await updateJob(jobHash, body, accessToken ?? '');

        return NextResponse.json(updated);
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

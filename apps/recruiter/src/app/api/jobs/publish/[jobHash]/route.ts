import { NextRequest, NextResponse } from 'next/server';

import { withHttpMetrics } from '@/_lib/metrics/withHttpMetrics';
import { isApiError } from '@/_lib/utils';
import { publishJobPost } from '@/services/job-ads/job-ads.service';

export async function POST(request: NextRequest, { params }: { params: Promise<{ jobHash: string }> }) {
    try {
        const { jobHash } = await params;
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        if (!jobHash) {
            return NextResponse.json({ error: 'Path parameter "jobHash" is required' }, { status: 400 });
        }

        const result = await withHttpMetrics(() => publishJobPost({ hash: jobHash }, accessToken ?? ''), {
            method: 'POST',
            serviceName: 'job-ads-service',
            url: `/publish/${jobHash}`,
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

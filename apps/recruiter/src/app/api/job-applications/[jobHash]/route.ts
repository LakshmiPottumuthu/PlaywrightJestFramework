import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getApplicationsForJob } from '@/services/job-applications/job-applications.service';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ jobHash: string }> }) {
    try {
        const { jobHash } = await params;

        if (!jobHash) return NextResponse.json({ error: 'Path parameter "jobHash" is required' }, { status: 400 });

        const result = await getApplicationsForJob(jobHash);

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

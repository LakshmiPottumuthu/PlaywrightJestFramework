import { NextRequest, NextResponse } from 'next/server';

import { withHttpMetrics } from '@/_lib/metrics/withHttpMetrics';
import { isApiError } from '@/_lib/utils';
import { checkUserByEmail } from '@/services/auth/auth.service';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const email = body.email as string;
        const result = await withHttpMetrics(() => checkUserByEmail({ email }), {
            method: 'POST',
            serviceName: 'auth-service',
            url: '/exists',
        });

        return NextResponse.json({
            ...result,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

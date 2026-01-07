import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { validTokenRequest } from '@/services/auth/auth.service';

export async function GET(request: NextRequest) {
    try {
        const authorization = request.headers.get('authorization') ?? '';

        const result = await validTokenRequest(authorization);

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

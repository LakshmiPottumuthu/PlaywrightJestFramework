import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getLocationByHash } from '@/services/locations/location.service';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ locationHash: string }> }) {
    try {
        const { locationHash } = await params;
        if (!locationHash) {
            return NextResponse.json({ error: 'Path parameter "locationHash" is required' }, { status: 400 });
        }

        const results = await getLocationByHash(locationHash);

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

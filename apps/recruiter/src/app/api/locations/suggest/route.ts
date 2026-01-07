import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { suggestLocations } from '@/services/locations/location.service';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const q = searchParams.get('q');
        // eslint-disable-next-line no-undefined
        const country = searchParams.get('country') || undefined;
        // eslint-disable-next-line no-undefined
        const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;
        const type = 'town,city,postcode';

        if (!q) {
            return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
        }

        const results = await suggestLocations(q, country, limit, type);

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

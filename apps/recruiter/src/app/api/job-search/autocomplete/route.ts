import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getJobTitlesBySearchTerm } from '@/services/job-search/job-search.service';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const query = searchParams.get('query');

        if (!query) {
            return NextResponse.json({ error: 'Query parameter "query" is required' }, { status: 400 });
        }

        const results = await getJobTitlesBySearchTerm(query);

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

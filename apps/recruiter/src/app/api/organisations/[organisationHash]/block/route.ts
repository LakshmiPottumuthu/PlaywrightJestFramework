import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { blockOrganisation } from '@/services/organisations/organisations.service';

export async function POST(_request: NextRequest, { params }: { params: Promise<{ organisationHash: string }> }) {
    try {
        const { organisationHash } = await params;
        if (!organisationHash)
            return NextResponse.json({ error: 'Path parameter "organisationHash" is required' }, { status: 400 });

        const result = await blockOrganisation(organisationHash);

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

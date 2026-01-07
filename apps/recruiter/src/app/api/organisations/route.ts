/* eslint-disable no-undefined */
import { NextRequest, NextResponse } from 'next/server';

import { isApiError, parseEnumParam } from '@/_lib/utils';
import { ORGANISATION_STATUSES } from '@/services/_types/organisations';
import { createOrganisation, searchOrganisations } from '@/services/organisations/organisations.service';

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { searchParams } = new URL(request.url);
        const q = searchParams.get('q') || undefined;
        const status = parseEnumParam(searchParams.get('status'), ORGANISATION_STATUSES);
        const created_from = searchParams.get('created_from') || undefined;
        const created_to = searchParams.get('created_to') || undefined;
        const owner = searchParams.get('owner') || undefined;

        const results = await searchOrganisations({ q, status, created_from, created_to, owner }, accessToken ?? '');

        return NextResponse.json(results);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const body = await request.json();
        const created = await createOrganisation(body, accessToken ?? '');

        return NextResponse.json(created, { status: 201 });
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

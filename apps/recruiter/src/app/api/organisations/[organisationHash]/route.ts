import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import {
    deleteOrganisation,
    getOrganisationByHash,
    updateOrganisation,
} from '@/services/organisations/organisations.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ organisationHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { organisationHash } = await params;

        if (!organisationHash)
            return NextResponse.json({ error: 'Path parameter "organisationHash" is required' }, { status: 400 });

        const result = await getOrganisationByHash(organisationHash, accessToken ?? '');

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ organisationHash: string }> }) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.split(' ')[1];

        const { organisationHash } = await params;
        const body = await request.json();
        const updated = await updateOrganisation(organisationHash, body, accessToken ?? '');

        return NextResponse.json(updated);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ organisationHash: string }> }) {
    try {
        const { organisationHash } = await params;
        await deleteOrganisation(organisationHash);

        return NextResponse.json(null, { status: 204 });
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getDocumentByHash } from '@/services/documents/documents.service';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ documentHash: string }> }) {
    try {
        const { documentHash } = await params;

        if (!documentHash) {
            return NextResponse.json({ error: 'Path parameter "documentHash" is required' }, { status: 400 });
        }

        const result = await getDocumentByHash(documentHash);

        if (!result) {
            return NextResponse.json({ error: 'Document not found' }, { status: 404 });
        }

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

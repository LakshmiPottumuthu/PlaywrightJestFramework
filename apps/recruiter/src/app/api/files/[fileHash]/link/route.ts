import { NextRequest, NextResponse } from 'next/server';

import { isApiError } from '@/_lib/utils';
import { getFileLinkByHash } from '@/services/files/files.service';

export async function GET(request: NextRequest, { params }: { params: Promise<{ fileHash: string }> }) {
    try {
        const { fileHash } = await params;
        const { searchParams } = new URL(request.url);
        const legacyUserId = searchParams.get('legacy_user_id');

        if (!fileHash) {
            return NextResponse.json({ error: 'Path parameter "fileHash" is required' }, { status: 400 });
        }

        // eslint-disable-next-line no-undefined
        const result = await getFileLinkByHash(fileHash, legacyUserId || undefined);

        if (!result) {
            return NextResponse.json({ error: 'File link not found' }, { status: 404 });
        }

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

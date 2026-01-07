import { NextRequest, NextResponse } from 'next/server';

import * as Yup from 'yup';

import { isApiError } from '@/_lib/utils';
import { resetPassword } from '@/services/auth/auth.service';

const schema = Yup.object({
    password: Yup.string().min(8),
});

export async function POST(request: NextRequest, { params }: { params: Promise<{ userHash: string }> }) {
    try {
        const body = await request.json();
        const authorization = request.headers.get('authorization') ?? '';
        const valid = await schema.validate(body);

        const userHash = await params.then((p) => p.userHash);

        if (!userHash) return NextResponse.json({ error: 'Field "userHash" is required' }, { status: 400 });

        const result = await resetPassword({ password: valid.password ?? '', user_hash: userHash }, authorization);

        return NextResponse.json(result);
    } catch (error) {
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

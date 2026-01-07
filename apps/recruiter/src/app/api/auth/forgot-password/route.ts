import { NextRequest, NextResponse } from 'next/server';

import * as Yup from 'yup';

import { isApiError } from '@/_lib/utils';
import { forgotPassword } from '@/services/auth/auth.service';

const schema = Yup.object({
    email: Yup.string().email().required(),
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const valid = await schema.validate(body);

        const result = await forgotPassword({ email: valid.email ?? '' });

        console.log({ result });

        if (!result) {
            return NextResponse.json({ error: 'Failed to send forgot password request' }, { status: 500 });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.log('Error in forgot password request:', error);
        if (isApiError(error)) {
            return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

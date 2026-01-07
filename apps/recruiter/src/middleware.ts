import { NextResponse } from 'next/server';

import { auth } from '@/app/api/auth/[...nextauth]/auth';

import { PUBLIC_ROUTES, REDIRECTS } from './constants/routes';

export default auth(async (req) => {
    const { nextUrl } = req;
    const path = nextUrl.pathname;
    const isAuth = !!req.auth;

    // Normalize (avoid trailing slash mismatch)
    const normalizedPath = path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path;

    // Check if current route is public
    const isPublic = PUBLIC_ROUTES.some(
        (allowed) => normalizedPath === allowed || normalizedPath.startsWith(`${allowed}/`)
    );

    let response: NextResponse;

    if (!isAuth && !isPublic) {
        response = NextResponse.redirect(new URL(REDIRECTS.TO_LOGIN, nextUrl));
    } else if (isAuth && isPublic) {
        response = NextResponse.redirect(new URL(REDIRECTS.TO_AFTER_LOGIN, nextUrl));
    } else {
        response = NextResponse.next();
    }

    if (!req.cookies.get('ph_distinct_id')) {
        const forwardedFor = req.headers.get('x-forwarded-for');
        const realIp = req.headers.get('x-real-ip');
        const ip = forwardedFor?.split(',')[0] || realIp || 'unknown';
        const userAgent = req.headers.get('user-agent') || 'unknown';
        const distinctId = `anonymous_${Buffer.from(ip + userAgent)
            .toString('base64')
            .slice(0, 16)}`;

        response.cookies.set('ph_distinct_id', distinctId, {
            httpOnly: false,
            // eslint-disable-next-line turbo/no-undeclared-env-vars
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 365 * 24 * 60 * 60,
        });
    }

    return response;
});

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images|ingest|mocks).*)'],
};

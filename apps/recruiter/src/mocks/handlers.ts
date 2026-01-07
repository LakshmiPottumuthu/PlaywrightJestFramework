import { HttpResponse, http } from 'msw';

import { UserByIdResponse } from '@/services/_types/app';
import { LoginResponse, ValidResponse200, ValidResponse201 } from '@/services/_types/auth';

// Helper to craft a JWT-like response
function makeJwt(extra?: Partial<LoginResponse>): LoginResponse {
    return {
        token: extra?.token ?? 'mock-token',
        user_hash: extra?.user_hash ?? 'mock-user-hash',
        expires: extra?.expires ?? new Date(Date.now() + 60 * 60 * 1000).toISOString(), // +1h
        last_activity: extra?.last_activity ?? new Date().toISOString(),
    };
}

export const handlers = [
    // ---- AUTH: /login ----
    // Match any origin + /login (real service path has no /auth prefix)
    // Exclude PostHog paths
    http.post('*/login', async ({ request }) => {
        const url = new URL(request.url);

        if (url.pathname.includes('/ingest')) {
            return;
        }

        try {
            const body: LoginResponse = makeJwt();

            return HttpResponse.json(body, { status: 200 });
        } catch {
            return HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 });
        }
    }),

    // ---- AUTH: /valid ----
    http.get('*/valid', ({ request }) => {
        const url = new URL(request.url);
        const forceRefresh = url.searchParams.get('force_refresh') === 'true';

        if (forceRefresh) {
            const body: ValidResponse201 = makeJwt({
                token: 'mock-token-refreshed',
                expires: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // new +1h
            });

            return HttpResponse.json(body, { status: 201 });
        }

        const body: ValidResponse200 = makeJwt();

        return HttpResponse.json(body, { status: 200 });
    }),

    // ---- AUTH: /logout ----
    http.post(
        '*/logout',
        () =>
            // 200, no body
            new HttpResponse(null, { status: 200 })
    ),

    // ---- APP: /users/:id ----
    http.get('*/users/:id', ({ params }) => {
        const idParam = typeof params.id === 'string' ? params.id : String(params.id ?? '');
        const user: UserByIdResponse = {
            id: idParam,
            name: 'Mock User',
            email: 'mock@example.com',
        };

        return HttpResponse.json(user, { status: 200 });
    }),
];

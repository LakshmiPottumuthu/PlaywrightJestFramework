import 'server-only';

import {
    CheckUserByEmailRequest,
    CheckUserByEmailResponse,
    ForgotPassRequest,
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    ResetPassPayload,
    UpdateUserPassResponse,
    ValidTokenResponse,
    ValidateTokenResponse,
} from '../_types/auth';
import { call, callVoid } from '../http';
import { getAuthApi } from './auth.client';

export const runtime = 'nodejs';

export async function login(payload: LoginRequest): Promise<LoginResponse> {
    const api = getAuthApi();

    return call(api.POST('/login', { body: payload }));
}

// The register function as described by the candidate API specs (the one we're using for now)
export async function register(payload: RegisterRequest, opts?: { partnerName?: string }): Promise<RegisterResponse> {
    const api = getAuthApi();

    return call(
        api.POST('/', {
            body: payload,
            // eslint-disable-next-line no-undefined
            params: opts?.partnerName ? { query: { partner_name: opts.partnerName } } : undefined,
        })
    );
}

export async function logout(accessToken?: string): Promise<void> {
    const api = getAuthApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;
    await callVoid(api.POST('/logout', { headers }));
}

export async function validateToken(forceRefresh = false, accessToken?: string): Promise<ValidateTokenResponse> {
    const api = getAuthApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET('/valid', {
            params: { query: { force_refresh: forceRefresh } },
            headers,
        })
    );
}

export async function resetPassword(
    payload: ResetPassPayload,
    authorization?: string
): Promise<UpdateUserPassResponse> {
    const api = getAuthApi();
    const { user_hash, password } = payload;
    // eslint-disable-next-line no-undefined
    const headers = authorization ? { Authorization: authorization } : undefined;

    return call(
        api.POST('/{user_hash}', {
            headers,
            body: {
                password: password ?? '',
            },
            params: {
                path: {
                    user_hash: user_hash,
                },
            },
        })
    );
}

export async function checkUserByEmail(req: CheckUserByEmailRequest): Promise<CheckUserByEmailResponse> {
    const api = getAuthApi();

    return call(
        api.POST('/exists', {
            body: {
                email: req.email,
            },
        })
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function forgotPassword(payload: ForgotPassRequest): Promise<any> {
    const api = getAuthApi();
    const { email } = payload;

    const headers = { 'Content-Type': 'application/json' };

    return call(
        api.POST('/forgotten', {
            headers,
            body: { email: email },
        })
    );
}

export async function validTokenRequest(authorization?: string): Promise<ValidTokenResponse> {
    const api = getAuthApi();
    // eslint-disable-next-line no-undefined
    const headers = authorization ? { Authorization: authorization } : undefined;

    return await call(api.GET('/valid', { headers }));
}

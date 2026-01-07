import 'server-only';

import { LoginRequest, LoginResponse, ValidateTokenResponse } from '../_types/candidate-auth';
import { call } from '../http';
import { getCandidateAuthApi } from './candidate-auth.client';

export async function login(payload: LoginRequest): Promise<LoginResponse> {
    const api = getCandidateAuthApi();

    return call(api.POST('/login', { body: payload }));
}

export async function validateToken(forceRefresh = false, accessToken?: string): Promise<ValidateTokenResponse> {
    const api = getCandidateAuthApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET('/valid', {
            params: { query: { force_refresh: forceRefresh } },
            headers,
        })
    );
}

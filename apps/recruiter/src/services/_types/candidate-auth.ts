// Define types for request and response based on OpenAPI spec
// Candidate auth service uses the same OpenAPI spec as the regular auth service
import type { paths as CandidateAuthPaths } from '@/types/auth-openapi';

// ---- Types from OpenAPI spec ----
export type LoginRequest = CandidateAuthPaths['/login']['post']['requestBody']['content']['application/json'];
export type LoginResponse = CandidateAuthPaths['/login']['post']['responses']['200']['content']['application/json'];
export type ValidResponse200 = CandidateAuthPaths['/valid']['get']['responses']['200']['content']['application/json'];
export type ValidResponse201 = CandidateAuthPaths['/valid']['get']['responses']['201']['content']['application/json'];
export type ValidateTokenResponse = ValidResponse200 | ValidResponse201;

// ---- Additional types specific to admin authentication (not in OpenAPI spec) ----
export interface AdminCredentials {
    email: string;
    password: string;
}

export interface AdminTokenInfo {
    token: string;
    expires: string;
    user_hash?: string;
}

export interface FetchWithAdminTokenOptions {
    service?: string;
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    headers?: Record<string, string>;
    body?: string;
}

export interface FetchWithAdminTokenResponse {
    data?: unknown;
    status: number;
}

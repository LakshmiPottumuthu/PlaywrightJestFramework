// Define types for request and response based on OpenAPI spec
import type { paths as AuthPaths } from '@/types/auth-openapi';

// ---- Types ----
export type LoginRequest = AuthPaths['/login']['post']['requestBody']['content']['application/json'];
export type LoginResponse = AuthPaths['/login']['post']['responses']['200']['content']['application/json'];
export type ValidResponse200 = AuthPaths['/valid']['get']['responses']['200']['content']['application/json'];
export type ValidResponse201 = AuthPaths['/valid']['get']['responses']['201']['content']['application/json'];

export type RegisterRequest = AuthPaths['/']['post']['requestBody']['content']['application/json'];
export type RegisterResponse = AuthPaths['/']['post']['responses']['200']['content']['application/json'];

export type ValidateTokenResponse = ValidResponse200 | ValidResponse201;

export type UpdateUserPassRequest = AuthPaths['/{user_hash}']['post']['requestBody']['content']['application/json'];
export type UpdateUserPassResponse =
    AuthPaths['/{user_hash}']['post']['responses']['200']['content']['application/json'];

export type ResetPassQueryRequest = AuthPaths['/{user_hash}']['post']['parameters']['path'];

export type ResetPassPayload = Pick<UpdateUserPassRequest, 'password'> & ResetPassQueryRequest;

export type CheckUserByEmailRequest = AuthPaths['/exists']['post']['requestBody']['content']['application/json'];

export type CheckUserByEmailResponse = AuthPaths['/exists']['post']['responses']['200']['content']['application/json'];

export type ForgotPassRequest = AuthPaths['/forgotten']['post']['requestBody']['content']['application/json'];

export type ValidTokenResponse = AuthPaths['/valid']['get']['responses']['200']['content']['application/json'];

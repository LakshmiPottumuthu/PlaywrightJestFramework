import 'server-only';

import { log } from '@/_lib/logger/server-logger';

import { getAdminAuthToken, revalidateAdminAuthToken } from './candidate-admin-auth.service';
import * as CandidateAuthService from './candidate-auth.service';

export interface VerificationResult {
    success: boolean;
    message: string;
    details?: {
        tokenObtained?: boolean;
        tokenValid?: boolean;
        tokenRevalidated?: boolean;
        apiCallSucceeded?: boolean;
        error?: string;
    };
}

export async function verifyAdminAuth(): Promise<VerificationResult> {
    const details: NonNullable<VerificationResult['details']> = {};

    try {
        const adminToken = await getAdminAuthToken();

        if (!adminToken) {
            return {
                success: false,
                message: 'Failed to obtain admin authentication token',
                details: { tokenObtained: false, error: 'getAdminAuthToken returned null' },
            };
        }

        details.tokenObtained = true;

        try {
            const validationResponse = await CandidateAuthService.validateToken(false, adminToken);

            if (validationResponse && validationResponse.token) {
                details.tokenValid = true;
            } else {
                details.tokenValid = false;
                details.error = 'Token validation returned invalid response';
            }
        } catch (validationError) {
            details.tokenValid = false;
            details.error = `Token validation error: ${validationError}`;
        }

        try {
            const revalidatedToken = await revalidateAdminAuthToken(adminToken);

            if (revalidatedToken) {
                details.tokenRevalidated = true;

                try {
                    const revalidatedResponse = await CandidateAuthService.validateToken(false, revalidatedToken);

                    if (revalidatedResponse && revalidatedResponse.token) {
                        details.apiCallSucceeded = true;
                    } else {
                        details.apiCallSucceeded = false;
                    }
                } catch {
                    details.apiCallSucceeded = false;
                }
            } else {
                details.tokenRevalidated = false;
                details.error = 'Token revalidation returned null';
            }
        } catch (revalidationError) {
            details.tokenRevalidated = false;
            details.error = `Token revalidation error: ${revalidationError}`;
        }

        const allStepsSucceeded = Boolean(
            details.tokenObtained && details.tokenValid && details.tokenRevalidated && details.apiCallSucceeded
        );

        return {
            success: allStepsSucceeded,
            message: allStepsSucceeded
                ? 'All admin authentication tests passed successfully'
                : 'Some admin authentication tests failed',
            details,
        };
    } catch (error) {
        log.error('Admin authentication verification failed', error as Error);

        return {
            success: false,
            message: 'Admin authentication verification failed with error',
            details: {
                ...details,
                error: error instanceof Error ? error.message : String(error),
            },
        };
    }
}

export async function quickVerifyAdminAuth(): Promise<boolean> {
    try {
        const token = await getAdminAuthToken();

        return token !== null;
    } catch (error) {
        log.error('Quick admin auth verification failed', error as Error);

        return false;
    }
}

export async function testAdminApiCall(endpoint: string): Promise<VerificationResult> {
    try {
        const adminToken = await getAdminAuthToken();
        if (!adminToken) {
            return {
                success: false,
                message: 'Failed to obtain admin token for API call test',
                details: { tokenObtained: false },
            };
        }

        if (endpoint !== '/valid') {
            return {
                success: false,
                message: `Endpoint ${endpoint} is not supported for testing yet. Only /valid is supported.`,
                details: {
                    tokenObtained: true,
                    apiCallSucceeded: false,
                    error: 'Unsupported endpoint for testing',
                },
            };
        }

        try {
            const validationResponse = await CandidateAuthService.validateToken(false, adminToken);

            const success = Boolean(validationResponse && validationResponse.token);

            return {
                success,
                message: success ? `Admin API call to ${endpoint} succeeded` : `Admin API call to ${endpoint} failed`,
                details: {
                    tokenObtained: true,
                    apiCallSucceeded: success,
                    // eslint-disable-next-line no-undefined
                    error: success ? undefined : 'Validation response was invalid',
                },
            };
        } catch {
            try {
                const refreshedToken = await revalidateAdminAuthToken(adminToken);
                const retryResponse = await CandidateAuthService.validateToken(false, refreshedToken as string);

                const success = Boolean(retryResponse && retryResponse.token);

                return {
                    success,
                    message: success
                        ? `Admin API call to ${endpoint} succeeded after token refresh`
                        : `Admin API call to ${endpoint} failed even after token refresh`,
                    details: {
                        tokenObtained: true,
                        apiCallSucceeded: success,
                        // eslint-disable-next-line no-undefined
                        error: success ? undefined : 'Validation failed even after token refresh',
                    },
                };
            } catch (retryError) {
                log.error('Admin API call test failed after retry', retryError as Error, { endpoint });

                return {
                    success: false,
                    message: `Admin API call test failed: ${retryError}`,
                    details: {
                        tokenObtained: true,
                        apiCallSucceeded: false,
                        error: retryError instanceof Error ? retryError.message : String(retryError),
                    },
                };
            }
        }
    } catch (error) {
        log.error('Admin API call test failed', error as Error, { endpoint });

        return {
            success: false,
            message: `Admin API call test failed: ${error}`,
            details: {
                apiCallSucceeded: false,
                error: error instanceof Error ? error.message : String(error),
            },
        };
    }
}

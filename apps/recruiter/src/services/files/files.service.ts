import 'server-only';

import { log } from '@/_lib/logger/server-logger';
import type { paths } from '@/types/files-openapi';

import { fetchWithAdminToken, getAdminAuthToken } from '../candidate-auth/candidate-admin-auth.service';
import { call } from '../http';
import { getFilesApi } from './files.client';

export type File = paths['/{file_hash}']['get']['responses'][200]['content']['application/json'];
export type FileLink = paths['/{file_hash}/link']['get']['responses'][200]['content']['application/json'];

/**
 * Get file by hash using Admin JWT
 * @param fileHash - The unique hash of the file to retrieve
 * @param legacyUserId - Optional legacy user ID for legacy file resolution
 * @returns File data or null if not found
 */
export async function getFileByHash(fileHash: string, legacyUserId?: string): Promise<File | null> {
    try {
        const adminToken = await getAdminAuthToken();
        if (!adminToken) {
            log.error('Failed to get admin token for file retrieval');

            return null;
        }

        const api = getFilesApi();
        const headers = { Authorization: `Bearer ${adminToken}` };

        const params: {
            path: { file_hash: string };
            query?: { legacy_user_id?: string };
        } = {
            path: { file_hash: fileHash },
        };

        if (legacyUserId) {
            params.query = { legacy_user_id: legacyUserId };
        }

        return call(
            api.GET('/{file_hash}', {
                headers,
                params,
            })
        );
    } catch (error) {
        log.error('Failed to fetch file by hash', error as Error, {
            fileHash,
            legacyUserId,
        });

        return null;
    }
}

/**
 * Get file download link by hash using Admin JWT
 * @param fileHash - The unique hash of the file to get link for
 * @param legacyUserId - Optional legacy user ID for legacy file resolution
 * @returns File link data or null if not found
 */
export async function getFileLinkByHash(fileHash: string, legacyUserId?: string): Promise<FileLink | null> {
    try {
        const adminToken = await getAdminAuthToken();
        if (!adminToken) {
            log.error('Failed to get admin token for file link retrieval');

            return null;
        }
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        const baseUrl = process.env.API_FILES_SERVICE_URL;
        if (!baseUrl) {
            log.error('API_FILES_SERVICE_URL not configured');

            return null;
        }

        // Construct URL for the file link endpoint
        let url = `${baseUrl}/${fileHash}/link`;

        // Add legacy_user_id as query parameter if provided
        if (legacyUserId) {
            url += `?legacy_user_id=${encodeURIComponent(legacyUserId)}`;
        }

        const response = await fetchWithAdminToken(url, adminToken, {
            method: 'GET',
        });

        if (response.status === 200 || response.status === 201) {
            return response.data as FileLink;
        }

        if (response.status === 404) {
            log.warn('File not found', { fileHash });

            return null;
        }

        if (response.status === 403) {
            log.warn('File is quarantined', { fileHash });

            return null;
        }

        if (response.status === 410) {
            log.warn('File has expired', { fileHash });

            return null;
        }

        log.error('Failed to fetch file link', new Error(`HTTP ${response.status}`), {
            fileHash,
        });

        return null;
    } catch (error) {
        log.error('Failed to fetch file link by hash', error as Error, {
            fileHash,
            legacyUserId,
        });

        return null;
    }
}

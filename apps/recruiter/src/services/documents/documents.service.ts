import 'server-only';

import { log } from '@/_lib/logger/server-logger';
import type { paths } from '@/types/documents-openapi';

// import { fetchWithAdminToken, getAdminAuthToken } from '../candidate-auth/candidate-admin-auth.service';
import { getAdminAuthToken } from '../candidate-auth/candidate-admin-auth.service';
import { call } from '../http';
import { getDocumentsApi } from './documents.client';

export type Document = paths['/{document_hash}']['get']['responses'][200]['content']['application/json'];

/**
 * Get document by hash using Admin JWT
 * @param documentHash - The unique hash of the document to retrieve
 * @returns Document data or null if not found
 */
export async function getDocumentByHash(documentHash: string): Promise<Document | null> {
    try {
        const adminToken = await getAdminAuthToken();
        if (!adminToken) {
            log.error('Failed to get admin token for document retrieval');

            return null;
        }

        const api = getDocumentsApi();
        const headers = { Authorization: `Bearer ${adminToken}` };

        return call(
            api.GET('/{document_hash}', {
                headers,
                params: {
                    path: {
                        document_hash: documentHash,
                    },
                },
            })
        );
    } catch (error) {
        log.error('Failed to fetch document by hash', error as Error, { documentHash });

        return null;
    }
}

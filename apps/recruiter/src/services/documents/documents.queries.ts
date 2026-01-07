import { useQuery } from '@tanstack/react-query';

import { type Document } from './documents.service';

const BASE_URL = '/api/documents';

/**
 * React Query hook to fetch a document by its hash
 * @param documentHash - The unique hash of the document to retrieve
 */
export function useDocument(documentHash: string | undefined) {
    return useQuery({
        queryKey: ['document', documentHash],
        enabled: !!documentHash,
        queryFn: async () => {
            const res = await fetch(`${BASE_URL}/${documentHash}`);
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch document');

            return data as Document;
        },
    });
}

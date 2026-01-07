import { useQuery } from '@tanstack/react-query';

import { type File, type FileLink } from './files.service';

const BASE_URL = '/api/files';

/**
 * React Query hook to fetch a file by its hash
 * @param fileHash - The unique hash of the file to retrieve
 * @param legacyUserId - Optional legacy user ID for legacy file resolution
 */
export function useFile(fileHash: string | undefined, legacyUserId?: string) {
    return useQuery({
        queryKey: ['file', fileHash, legacyUserId],
        enabled: !!fileHash,
        queryFn: async () => {
            let url = `${BASE_URL}/${fileHash}`;

            if (legacyUserId) {
                url += `?legacy_user_id=${encodeURIComponent(legacyUserId)}`;
            }

            const res = await fetch(url);
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch file');

            return data as File;
        },
    });
}

/**
 * React Query hook to fetch a file download link by its hash
 * @param fileHash - The unique hash of the file to get link for
 * @param legacyUserId - Optional legacy user ID for legacy file resolution
 */
export function useFileLink(fileHash: string | undefined, legacyUserId?: string) {
    return useQuery({
        queryKey: ['file_link', fileHash, legacyUserId],
        enabled: !!fileHash,
        queryFn: async () => {
            let url = `${BASE_URL}/${fileHash}/link`;

            if (legacyUserId) {
                url += `?legacy_user_id=${encodeURIComponent(legacyUserId)}`;
            }

            const res = await fetch(url);
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch file link');

            return data as FileLink;
        },
    });
}

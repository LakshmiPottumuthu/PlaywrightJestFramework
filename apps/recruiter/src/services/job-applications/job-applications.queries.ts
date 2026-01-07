import { useSession } from 'next-auth/react';

import { useQuery } from '@tanstack/react-query';

import { type FullApplication, FullApplicationResponse } from './job-applications.service';

const BASE_URL = '/api/job-applications';

export function useJobApplications(hash: string | undefined) {
    const { data: session } = useSession();

    return useQuery({
        queryKey: ['job_applications', hash],
        enabled: !!hash,
        queryFn: async () => {
            const res = await fetch(`${BASE_URL}/${hash}`, {
                headers: {
                    Authorization: `Bearer ${session?.accessToken ?? ''}`,
                },
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? 'Failed to fetch job applications');

            // eslint-disable-next-line no-shadow
            return (data as FullApplicationResponse[]).map(({ data }) => data) as FullApplication[];
        },
    });
}

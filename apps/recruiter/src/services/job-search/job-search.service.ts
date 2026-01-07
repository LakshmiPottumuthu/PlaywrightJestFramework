import 'server-only';

import type { paths } from '@/types/job-search-openapi';

import { call } from '../http';
import { getJobSearchApi } from './job-search.client';

export type GetAutocompleteTitleResponse =
    paths['/autocomplete/{field}']['get']['responses']['200']['content']['application/json'];

export async function getJobTitlesBySearchTerm(term: string): Promise<GetAutocompleteTitleResponse> {
    const api = getJobSearchApi();

    return call(
        api.GET('/autocomplete/{field}', {
            params: {
                path: { field: 'title' },
                query: { value: term },
            },
        })
    );
}

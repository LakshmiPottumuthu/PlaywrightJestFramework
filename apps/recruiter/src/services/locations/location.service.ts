import type { LocationResponse, SearchResponse } from '../_types/location';
import { call } from '../http';
import { getLocationApi } from './location.client';

export async function searchLocations(q: string, country?: string, limit?: number): Promise<SearchResponse> {
    const api = getLocationApi();

    return call(
        api.GET('/search', {
            params: {
                query: {
                    q,
                    ...(country && { country }),
                    ...(limit && { limit }),
                },
            },
        })
    );
}

export async function suggestLocations(
    q: string,
    country?: string,
    limit?: number,
    type?: string
): Promise<SearchResponse> {
    const api = getLocationApi();

    return call(
        api.GET('/suggest', {
            params: {
                query: {
                    q,
                    ...(country && { country }),
                    ...(limit && { limit }),
                    ...(type && { type }),
                },
            },
        })
    );
}

export async function getLocationByHash(hash: string): Promise<LocationResponse> {
    const api = getLocationApi();

    return call(
        api.GET('/location/{location_hash}', {
            params: {
                path: {
                    location_hash: hash,
                },
            },
        })
    );
}

import { paths } from '@/types/location-openapi';

export type SearchResponse = paths['/search']['get']['responses']['200']['content']['application/json'];

export type LocationResponse =
    paths['/location/{location_hash}']['get']['responses']['200']['content']['application/json'];

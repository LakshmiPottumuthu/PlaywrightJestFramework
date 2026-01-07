import US_STATES, { STATE_ABBREVIATION_MAP } from '@/constants/usStates';
import { FullApplication } from '@/services/job-applications/job-applications.service';

type LocationType = {
    city: FullApplication['candidate.location.city'];
    county: FullApplication['candidate.location.county'];
    state: FullApplication['candidate.location.state'];
    latitude: FullApplication['candidate.location.point.lat'];
    longitude: FullApplication['candidate.location.point.lon'];
};

export const getLocationDisplay = (location: LocationType): string => {
    const parts: string[] = [];

    if (location.city) {
        parts.push(location.city);
    } else if (location.county) {
        parts.push(location.county);
    }

    if (location.state) {
        parts.push(STATE_ABBREVIATION_MAP[location.state as (typeof US_STATES)[number]]);
    }

    return parts.length > 0 ? parts.join(', ') : 'Location not specified';
};

'use client';

import React from 'react';

import { Chip, Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { FullApplication } from '@/services/job-applications/job-applications.service';

import { getLocationDisplay } from '../_utils/getLocationDisplay';

type LocationType = {
    city: FullApplication['candidate.location.city'];
    county: FullApplication['candidate.location.county'];
    state: FullApplication['candidate.location.state'];
    latitude: FullApplication['candidate.location.point.lat'];
    longitude: FullApplication['candidate.location.point.lon'];
};

function Location({
    location,
    hasDrivingLicense,
    isWillingToRelocate,
}: {
    location: LocationType;
    hasDrivingLicense: boolean;
    isWillingToRelocate: boolean;
}) {
    const locationDisplay = getLocationDisplay(location);
    const hasLocation = !!(location.city || location.county || location.state);

    return (
        <div className="gap-l my-m flex flex-col max-lg:w-full! lg:max-w-[806px]">
            <div className="flex flex-col justify-between md:flex-row">
                <h2 className="gap-s px-xs textsize-heading-m max-sm:textsize-heading-s flex items-center font-semibold">
                    <Icon name="location_on" size="xl" />
                    <span className={cn(!hasLocation && 'text-body-subtle')}>{locationDisplay}</span>
                </h2>
                <span className="flex flex-col md:flex-row">
                    {hasDrivingLicense && (
                        <Chip>
                            <Icon name="check" /> Driving License
                        </Chip>
                    )}
                    {isWillingToRelocate && (
                        <Chip>
                            <Icon name="check" /> Willing to Relocate
                        </Chip>
                    )}
                </span>
            </div>

            {/* Swap lat/lon */}
            <iframe
                src={`https://www.google.com/maps?q=loc:${location?.longitude},${location?.latitude}&zoom=14&output=embed`}
                style={{ border: 0, borderRadius: 12, overflow: 'hidden' }}
                loading="lazy"
                className="h-[300px] max-lg:w-full lg:w-3xl"
                title="Google Maps Location"
            ></iframe>
        </div>
    );
}

export default Location;

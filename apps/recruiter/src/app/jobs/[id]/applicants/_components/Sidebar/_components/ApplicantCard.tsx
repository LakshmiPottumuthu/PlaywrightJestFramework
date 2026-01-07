import React from 'react';

import { Avatar, Card, Divider, Icon, formatRelativeDate } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { type FullApplication } from '@/services/job-applications/job-applications.service';

import { getLocationDisplay } from '../../../_utils/getLocationDisplay';

interface ApplicantCardProps {
    applicant: FullApplication;
    isActive?: boolean;
    index?: number;
    onClick: () => void;
}

const ACTIVE_STYLES = 'border-info border bg-accents-blueberry-50';

const ApplicantCard: React.FC<ApplicantCardProps> = ({ applicant, isActive, index, onClick }) => {
    const fullName = `${applicant['candidate.first_name']} ${applicant['candidate.last_name']}`;
    const locationDisplay = getLocationDisplay({
        city: applicant['candidate.location.city'],
        county: applicant['candidate.location.county'],
        state: applicant['candidate.location.state'],
        latitude: applicant['candidate.location.point.lat'],
        longitude: applicant['candidate.location.point.lon'],
    });
    const hasLocation = !!(
        applicant['candidate.location.city'] ||
        applicant['candidate.location.county'] ||
        applicant['candidate.location.state']
    );

    return (
        <Card
            variant="outlined"
            className={cn(
                'gap-s border-action-primary-outline flex w-full cursor-pointer flex-col p-0 transition hover:shadow-lg max-lg:w-full lg:max-w-[300px]',
                isActive && ACTIVE_STYLES
            )}
            role="button"
            onClick={onClick}
        >
            <div className="flex justify-between">
                <span className="gap-s flex items-center">
                    <Avatar name={fullName} colorIndex={index} size="sm" />
                    <h3 className="text-body-m font-medium">{fullName}</h3>
                </span>
                <span className="textsize-body-xs text-body-subtle">
                    {formatRelativeDate(applicant['application.created_at'])}
                </span>
            </div>
            <Divider />
            <p className="gap-s px-xs flex items-center">
                <Icon name="location_on" size="lg" color="text-body-subtle" />
                <span className={cn(!hasLocation && 'text-body-subtle italic')}>{locationDisplay}</span>
            </p>
        </Card>
    );
};

export default ApplicantCard;

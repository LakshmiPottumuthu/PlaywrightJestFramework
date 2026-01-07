'use client';

import { ReactNode } from 'react';

import { Chip, Icon, formatRelativeDate } from '@cv-library/ui';

import { RESUME_LIBRARY_URL } from '@/constants/envConstants';
import { JobDetailsData } from '@/services/job-details/job-details.service';
import { getJobType, getJobTypeColor, getJobTypeIcon } from '@/utils';

interface JobDetailsSidebarProps {
    jobData: JobDetailsData;
}

interface JobDetailListItemProps {
    icon: string;
    children: ReactNode;
}

function JobDetailListItem({ icon, children }: JobDetailListItemProps) {
    return (
        <li className="text-body-subtle flex items-center justify-start">
            <div className="me-1 mt-1 w-6 shrink-0">
                <Icon name={icon} size="xl" color="text-[#A6A6A6]" />
            </div>
            <div className="min-w-0 flex-1">{children}</div>
        </li>
    );
}

export default function JobDetailsSidebar({ jobData }: JobDetailsSidebarProps) {
    const { job } = jobData;

    const jobType = getJobType(job.campaign?.budget?.type);

    const createdDate = (() => {
        try {
            if (job.metadata?.created) {
                return formatRelativeDate(job.metadata.created);
            }

            return 'Unknown';
        } catch (error) {
            console.error('Error formatting date:', error);

            return 'Unknown';
        }
    })();

    const jobUrl = `${RESUME_LIBRARY_URL}/job/${job.hash}`;

    return (
        <>
            <div className="flex justify-center">
                <Chip size="sm" color={getJobTypeColor(jobType)}>
                    <Icon name={getJobTypeIcon(jobType)} />
                    {jobType}
                </Chip>
                <a href={jobUrl} target="_blank" rel="noopener noreferrer" className="ms-4">
                    <Icon
                        name="open_in_new"
                        color="body-primary"
                        size="xl"
                        className="cursor-pointer transition-opacity hover:opacity-70"
                    />
                </a>
            </div>

            <h1 className="mb-4 text-2xl font-semibold">{job.title || 'Untitled Job'}</h1>
            <ul className="text-body-subtle font-regular text-md space-y-1 tracking-tight">
                <JobDetailListItem icon="location_on">
                    {job.location?.name && job.location?.state
                        ? `${job.location.name}, ${job.location.state}`
                        : 'Location not specified'}
                </JobDetailListItem>
                <JobDetailListItem icon="calendar_today">{createdDate}</JobDetailListItem>
            </ul>
        </>
    );
}

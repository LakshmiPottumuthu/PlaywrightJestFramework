'use client';

import { ReactNode } from 'react';

import { Card, Divider, Icon } from '@cv-library/ui';

import { JobDetailsData } from '@/services/job-details/job-details.service';
import { formatPayFrequency, formatSalaryRange } from '@/utils';

interface JobDetailsContentProps {
    jobData: JobDetailsData;
}

interface JobDetailContentCardProps {
    icon: string;
    cardValue?: string;
    cardLabel?: string;
    className?: string;
    children?: ReactNode;
}

function JobDetailContentCard({ children, icon, cardValue, cardLabel, className }: JobDetailContentCardProps) {
    return (
        <Card variant="outlined" className={`border-primary ${className || ''}`}>
            <div className="flex flex-col">
                <Icon name={icon} size="xl" />
                <div className="text-md mt-4 font-semibold">{cardValue}</div>
                <div className="text-body-subtle mt-1 text-xs">{cardLabel}</div>
                {children && <Divider className="my-4" />}
                {children && children}
            </div>
        </Card>
    );
}

export default function JobDetailsContent({ jobData }: JobDetailsContentProps) {
    const { job } = jobData;

    const location =
        job.location?.name && job.location?.state ? `${job.location.name}, ${job.location.state}` : 'Not specified';

    const contractType = job.contract || 'Not specified';
    const salaryRange = formatSalaryRange(job.salary) || 'Not specified';
    const payFrequency = formatPayFrequency(job.salary?.period);

    const salaryWithFrequency =
        salaryRange !== 'Not specified' && payFrequency !== 'N/A' ? `${salaryRange} (${payFrequency})` : salaryRange;

    const description = job.description || 'No description available for this job posting.';

    return (
        <>
            <div className="mb-6 grid grid-cols-5 gap-6">
                <JobDetailContentCard icon="location_on" cardValue={location} cardLabel="Location" />
                <JobDetailContentCard icon="handshake" cardValue={contractType} cardLabel="Contract Type" />
                <JobDetailContentCard icon="attach_money" cardValue={salaryWithFrequency} cardLabel="Salary Range" />
            </div>
            <JobDetailContentCard icon="article" cardValue="Job Description" cardLabel="Details">
                <div
                    className="prose text-sm whitespace-pre-wrap text-gray-700 marker:text-black"
                    dangerouslySetInnerHTML={{ __html: description }}
                />
            </JobDetailContentCard>
        </>
    );
}

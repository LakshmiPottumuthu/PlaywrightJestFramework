import React from 'react';

import { Chip, ChipColor, ChipSize } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { JobStatus, JobStatusType } from '@/services/_types/dashboard';

const STATUS_CHIP_COLORS: Record<JobStatusType, ChipColor<'flat'>> = {
    [JobStatus.Active]: 'success',
    [JobStatus.Paused]: 'warning',
    [JobStatus.Draft]: 'info',
    [JobStatus.Expired]: 'neutral',
};

const STATUS_CHIP_STYLES: Record<JobStatusType, string> = {
    [JobStatus.Active]: '',
    [JobStatus.Paused]: '',
    [JobStatus.Draft]: '',
    [JobStatus.Expired]: 'opacity-60',
};

const STATUS_LABELS: Record<JobStatusType, string> = {
    [JobStatus.Active]: 'Boosted',
    [JobStatus.Paused]: '',
    [JobStatus.Draft]: 'Draft',
    [JobStatus.Expired]: 'Expired',
};

interface JobStatusChipProps {
    status: JobStatusType;
    size?: ChipSize;
    className?: string;
}

const JobStatusChip = ({ status, className, size = 'md' }: JobStatusChipProps) => {
    if (status === JobStatus.Paused) return null;

    return (
        <Chip
            color={STATUS_CHIP_COLORS[status]}
            className={cn(STATUS_CHIP_STYLES[status], 'inline-flex', className)}
            size={size}
        >
            {STATUS_LABELS[status]}
        </Chip>
    );
};

export default JobStatusChip;

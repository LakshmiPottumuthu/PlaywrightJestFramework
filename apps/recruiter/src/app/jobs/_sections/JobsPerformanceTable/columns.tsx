import React from 'react';

import Link from 'next/link';

import { Button, Chip, Icon } from '@cv-library/ui';
import { CellContext, ColumnDef } from '@tanstack/react-table';

import { cn } from '@/_lib/utils';
import JobStatusChip from '@/app/_shared/JobStatusChip';
import PostedDate from '@/app/_shared/PostedDate';
import { ROUTES } from '@/constants/routes';
import { DashboardJob, JobSource, JobSourceType, JobStatus, JobStatusType } from '@/services/_types/dashboard';

import { JOB_COLUMN_KEYS } from './types';

const SOURCE_ICON_NAMES: Record<JobSourceType, string> = {
    [JobSource.Manual]: 'highlight_mouse_cursor',
    [JobSource.Feed]: 'database',
};

const SHARED_EXPIRED_STYLES = 'opacity-60';

/* eslint-disable  @typescript-eslint/no-explicit-any */
type JobCellProps = CellContext<DashboardJob, any>;

const isExpired = (row: DashboardJob) => row.status === JobStatus.Expired;
const isDraft = (row: DashboardJob) => row.status === JobStatus.Draft;

export const JobTitleCell = ({ row }: JobCellProps) => {
    const { title, location, job_hash } = row.original;
    const expired = isExpired(row.original);
    const href = ROUTES.JOBS.ID(job_hash);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (expired) {
            e.preventDefault();
        }
    };

    return (
        <div className="gap-xxs flex flex-col xl:min-w-80!">
            <Link
                href={href}
                onClick={handleClick}
                aria-disabled={expired}
                className={cn(
                    'textsize-body-m font-semibold',
                    !expired && 'text-body-default hover:text-link cursor-pointer hover:underline',
                    expired && SHARED_EXPIRED_STYLES,
                    expired && 'cursor-default no-underline'
                )}
            >
                {title}
            </Link>
            <div className="gap-xxs flex items-center">
                <Icon name={'location_on'} className="text-body-subtle" />
                <span className="textsize-body-s text-body-subtle">{location.name}</span>
            </div>
        </div>
    );
};

export const RefCell = ({ getValue, row }: JobCellProps) => {
    // @ts-expect-error Pending BE work to add reference property
    const reference = getValue<DashboardJob['reference']>() || '—';
    const expired = isExpired(row.original);

    return <span className={cn('textsize-body-m', expired && SHARED_EXPIRED_STYLES)}>{reference}</span>;
};

export const PostedCell = ({ row }: JobCellProps) => {
    const expired = isExpired(row.original);

    return <PostedDate date={row.original.metadata.created} className={cn(expired && SHARED_EXPIRED_STYLES)} />;
};

export const StatusCell = ({ getValue, row }: JobCellProps) => {
    const status = getValue<JobStatusType>();
    const expired = isExpired(row.original);

    return <JobStatusChip status={status} className={cn(expired && SHARED_EXPIRED_STYLES)} />;
};

export const SourceCell = ({ getValue, row }: JobCellProps) => {
    if (isDraft(row.original)) {
        return null;
    }
    const source = getValue<JobSourceType>() ? JobSource.Feed : JobSource.Manual;
    const expired = isExpired(row.original);

    return (
        <span className="flex">
            <Chip className={cn(expired && SHARED_EXPIRED_STYLES)}>
                <Icon name={SOURCE_ICON_NAMES[source]} />
                {source}
            </Chip>
        </span>
    );
};

export const ApplicationsCell = ({ getValue, row }: JobCellProps) => {
    if (isDraft(row.original)) {
        return null;
    }

    const applicationCount = getValue<number>() ?? 0;
    const expired = isExpired(row.original);

    const isDisabled = expired || !applicationCount;

    return (
        <Button
            as={Link}
            href={`/jobs/${row.original.job_hash}/applicants`}
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.stopPropagation();
            }}
            variant="text"
            disabled={isDisabled}
            className={cn(
                'gap-xs items-left text-action-primary text-left',
                expired && SHARED_EXPIRED_STYLES,
                isDisabled && 'text-body'
            )}
        >
            {applicationCount} Apps
        </Button>
    );
};

export const CampaignCell = ({ getValue, row }: JobCellProps) => {
    if (isDraft(row.original)) {
        return null;
    }

    const expired = isExpired(row.original);

    return (
        <div
            className={cn(
                'gap-s textsize-body-m md:max-w-unset! flex max-w-60 items-center',
                expired && SHARED_EXPIRED_STYLES
            )}
        >
            <Icon name="campaign" size="xl" className="text-body-subtle" />
            <span className="truncate">
                {/*  @ts-expect-error Pending BE work to add reference property */}
                {getValue<DashboardJob['campaign']['name']>()}
            </span>
        </div>
    );
};
export const columns: ColumnDef<DashboardJob>[] = [
    {
        header: 'Job Title',
        accessorKey: JOB_COLUMN_KEYS.TITLE,
        cell: JobTitleCell,
    },
    {
        header: 'Status',
        accessorKey: JOB_COLUMN_KEYS.STATUS,
        cell: StatusCell,
        filterFn: 'arrIncludesSome',
    },
    {
        header: 'Ref',
        accessorKey: JOB_COLUMN_KEYS.REF,
        cell: RefCell,
        filterFn: 'arrIncludesSome',
    },
    {
        header: 'Posted',
        accessorKey: JOB_COLUMN_KEYS.POSTED,
        cell: PostedCell,
        filterFn: 'arrIncludesSome',
    },
    {
        header: 'Campaign',
        accessorKey: JOB_COLUMN_KEYS.CAMPAIGN,
        cell: CampaignCell,
    },
    {
        header: 'Source',
        accessorKey: JOB_COLUMN_KEYS.SOURCE,
        cell: SourceCell,
        filterFn: 'arrIncludesSome',
    },
    {
        header: 'Applications',
        accessorKey: JOB_COLUMN_KEYS.APPLICATIONS,
        cell: ApplicationsCell,
    },
];

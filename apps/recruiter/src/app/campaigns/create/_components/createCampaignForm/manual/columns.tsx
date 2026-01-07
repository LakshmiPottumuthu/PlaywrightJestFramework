import React from 'react';

import { Chip, Icon, createSelectionColumn } from '@cv-library/ui';
import { CellContext, ColumnDef } from '@tanstack/react-table';

import { cn } from '@/_lib/utils';
import { formatJobLocation } from '@/utils/jobUtils';

import { ManualFeedJob } from '../../../manual/types';

/* eslint-disable  @typescript-eslint/no-explicit-any */
type JobCellProps = CellContext<ManualFeedJob, any>;

export const JobTitleCell = ({ row }: JobCellProps) => {
    const { title, location } = row.original;

    return (
        <div className="gap-xxs flex flex-col">
            <span
                className={cn(
                    'textsize-body-m font-semibold',
                    'text-body-default hover:text-link cursor-pointer hover:underline'
                )}
            >
                {title}
            </span>
            <div className="gap-xxs flex items-center">
                <Icon name={'location_on'} className="text-body-subtle" />
                <span className="textsize-body-s text-body-subtle">
                    {formatJobLocation(location.name ?? location.city, location.state)}
                </span>
            </div>
        </div>
    );
};

export const StatusCell = ({ row }: JobCellProps) => {
    const status = row.original.status;

    return <Chip className="justify-center">{status}</Chip>;
};

const RefCell = ({ row }: JobCellProps) => {
    const refID = row.original.refID;

    return <span className="textsize-body-s">{refID}</span>;
};

export const JOB_COLUMN_KEYS = {
    TITLE: 'title',
    REF: 'ref',
    STATUS: 'status',
} as const;

export const columns: ColumnDef<ManualFeedJob>[] = [
    createSelectionColumn<ManualFeedJob>(),
    {
        header: 'Job Title',
        accessorKey: JOB_COLUMN_KEYS.TITLE,
        cell: JobTitleCell,
    },
    {
        header: 'Ref',
        accessorKey: JOB_COLUMN_KEYS.REF,
        cell: RefCell,
        filterFn: 'arrIncludesSome',
        meta: {
            align: 'left',
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
    },
    {
        header: 'Status',
        accessorKey: JOB_COLUMN_KEYS.STATUS,
        cell: StatusCell,
        filterFn: 'arrIncludesSome',
        meta: {
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%]' },
        },
    },
];

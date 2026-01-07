import React from 'react';

import { formatDisplayNumber } from '@cv-library/ui';
import { ColumnDef } from '@tanstack/react-table';

import PostedDate from '@/app/_shared/PostedDate';
import { DEFAULT_CURRENCY, DEFAULT_LOCALE } from '@/constants/i18n';
import '@/services/_types/campaigns';
import { CampaignBudgetType, CampaignJob } from '@/services/_types/campaigns';
import { JobStatus } from '@/services/_types/dashboard';

import { JobTitleCell, RefCell, StatusCell } from './sharedCells/SharedCells';
import { CAMPAIGN_JOBS_COLUMN_KEYS, CampaignJobsCell } from './types';

const isExpired = (row: CampaignJob) => {
    const status = row.state;
    const isRowExpired = status === JobStatus.Expired;

    return isRowExpired;
};

export const PostedCell = ({ row }: CampaignJobsCell) => {
    const { posted } = row.original;

    if (!posted) return null;

    return <PostedDate date={posted} disabled={isExpired(row.original)} />;
};

const ApplicationsCell = ({ row }: CampaignJobsCell) => {
    const applcations_count = row.original.applications_count;

    return <span className="textsize-body-m font-body-secondary text-action-primary">{applcations_count} Apps</span>;
};

const BidCell = ({ row }: CampaignJobsCell) => {
    const bid_value = row.original.bid_value;

    return (
        <span className="textsize-body-m">
            {formatDisplayNumber({
                value: bid_value.toString(),
                intlConfig: { locale: DEFAULT_LOCALE, currency: DEFAULT_CURRENCY },
            })}
        </span>
    );
};

export const getColumns = (budgetType: CampaignBudgetType): ColumnDef<CampaignJob>[] => [
    {
        header: 'Job Title',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.TITLE,
        cell: JobTitleCell,
    },
    {
        header: 'Status',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.STATUS,
        cell: StatusCell,
        meta: {
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
        filterFn: 'arrIncludesSome',
    },
    {
        header: 'Ref',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.REF,
        cell: RefCell,
        meta: {
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
    },
    {
        header: 'Posted',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.POSTED,
        cell: PostedCell,
        meta: {
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
    },
    {
        header: 'Applications',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.APPLICATIONS,
        cell: ApplicationsCell,
        meta: {
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
    },
    {
        header: `Bid (${budgetType.toUpperCase()})`,
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.BID,
        cell: BidCell,
        meta: {
            headerProps: { className: 'w-[1%] text-nowrap' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
    },
];

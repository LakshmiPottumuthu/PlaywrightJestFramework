import React from 'react';

import Link from 'next/link';

import { Chip, ChipColor, Icon } from '@cv-library/ui';
import { CellContext, ColumnDef } from '@tanstack/react-table';

import { cn } from '@/_lib/utils';
import { CampaignStateChip } from '@/app/_shared/CampaignStateChip';
import PostedDate from '@/app/_shared/PostedDate';
import ProgressBar from '@/app/_shared/ProgressBar';
import { ROUTES } from '@/constants/routes';
import { CAMPAIGN_PACING, CampaignItem, CampaignPacing, CampaignState } from '@/services/_types/campaigns';

/* eslint-disable  @typescript-eslint/no-explicit-any */
type JobCellProps = CellContext<CampaignItem, any>;

export const CAMPAIGNS_COLUMN_KEYS = {
    NAME: 'name',
    CREATED: 'duration.start',
    STATUS: 'state',
    PERFORMANCE: 'boost.performance',
    BUDGET: 'budget',
    AVERAGE: 'avgCost',
    PACING: 'pacing_strategy',
    PRIORITY: 'priority',
    EXPIRED: 'expired',
} as const;

const PACING_CHIP_COLORS: Record<CampaignPacing, ChipColor<'flat'>> = {
    [CAMPAIGN_PACING.BALANCED]: 'success',
    [CAMPAIGN_PACING.FAST]: 'danger',
    [CAMPAIGN_PACING.SLOW]: 'warning',
};

const PACING_LABEL: Record<CampaignPacing, string> = {
    [CAMPAIGN_PACING.BALANCED]: 'On Track',
    [CAMPAIGN_PACING.FAST]: 'Overspending',
    [CAMPAIGN_PACING.SLOW]: 'Underspending',
};

const isExpired = (row: CampaignItem) => {
    const endDate = new Date(row.duration.end);
    const now = new Date();

    return now > endDate;
};

const CampaignNameCell = ({ row }: JobCellProps) => {
    const { name, hash, jobs } = row.original;

    const expired = isExpired(row.original);

    return (
        <div className="gap-xxs flex flex-col">
            <Link
                aria-disabled={expired}
                href={ROUTES.JOBS.ID(hash)}
                className={cn(
                    'textsize-body-m font-semibold',
                    !expired && 'text-body-default hover:text-link cursor-pointer hover:underline',
                    expired && 'cursor-default no-underline opacity-60'
                )}
            >
                {name}
            </Link>
            <div className="gap-xxs flex items-center">
                <Icon name="business_center" className="text-body-subtle" />
                <span className="textsize-body-s text-body-subtle">{jobs?.length} Jobs</span>
            </div>
        </div>
    );
};

const CreatedCell = ({ row }: JobCellProps) => (
    <PostedDate date={row.original.duration?.start} disabled={isExpired(row.original)} />
);

const StatusCell = ({ getValue, row }: JobCellProps) => {
    const status = getValue<CampaignState>();

    return <CampaignStateChip status={status} isExpired={isExpired(row.original)} />;
};

const PerformanceCell = ({ row }: JobCellProps) => {
    const { boost, budget } = row.original;

    return (
        <div className={cn('gap-xxs flex flex-col', isExpired(row.original) && 'opacity-60')}>
            <div className={cn('textsize-body-m font-semibold')}>{boost?.performance} clicks</div>
            <div className="gap-xxs flex items-center">
                <Icon name="ads_click" className="text-body-subtle" />
                <span className="textsize-body-s text-body-subtle">{budget?.type?.toUpperCase()}</span>
            </div>
        </div>
    );
};

const BudgetSpentCell = ({ row }: JobCellProps) => {
    const { budget } = row.original;

    return <ProgressBar value={budget?.value} max={budget?.target} currency="USD" disabled={isExpired(row.original)} />;
};

const AvgCostCell = ({ row }: JobCellProps) => {
    const { avgCost } = row.original;

    return <div className={cn(isExpired(row.original) && 'opacity-60')}>${avgCost ?? '-'}</div>;
};

const PacingCell = ({ row }: JobCellProps) => {
    const { pacing_strategy } = row.original;

    if (isExpired(row.original)) return null;

    return (
        <Chip color={PACING_CHIP_COLORS[pacing_strategy]} className="inline-flex">
            {PACING_LABEL[pacing_strategy]}
        </Chip>
    );
};

const PriorityCell = ({ row }: JobCellProps) => {
    const { priority } = row.original;

    if (isExpired(row.original)) return null;

    return <div>{priority}</div>;
};

export const columns: ColumnDef<CampaignItem>[] = [
    {
        header: 'Campaign Name',
        accessorKey: CAMPAIGNS_COLUMN_KEYS.NAME,
        cell: CampaignNameCell,
        filterFn: 'arrIncludesSome',
    },
    {
        header: 'Created',
        accessorKey: CAMPAIGNS_COLUMN_KEYS.CREATED,
        cell: CreatedCell,
    },
    {
        header: 'Status',
        accessorKey: CAMPAIGNS_COLUMN_KEYS.STATUS,
        cell: StatusCell,
    },
    {
        header: 'Performance',
        id: CAMPAIGNS_COLUMN_KEYS.PERFORMANCE,
        cell: PerformanceCell,
    },
    {
        header: 'Budget Spent',
        id: CAMPAIGNS_COLUMN_KEYS.BUDGET,
        cell: BudgetSpentCell,
    },
    {
        header: 'Avg Cost',
        id: CAMPAIGNS_COLUMN_KEYS.AVERAGE,
        cell: AvgCostCell,
    },
    {
        header: 'Pacing',
        id: CAMPAIGNS_COLUMN_KEYS.PACING,
        cell: PacingCell,
    },
    {
        header: 'Priority',
        accessorKey: CAMPAIGNS_COLUMN_KEYS.PRIORITY,
        cell: PriorityCell,
        meta: {
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
    },
    {
        id: CAMPAIGNS_COLUMN_KEYS.EXPIRED,
        accessorFn: (row) => isExpired(row),
        enableHiding: true,
    },
];

import React from 'react';

import { Button, DataTable, Icon, useConfiguredTable } from '@cv-library/ui';
import { ColumnDef } from '@tanstack/react-table';
import { useFormikContext } from 'formik';

import { CostType } from '@/app/campaigns/create/types';
import { CampaignJob } from '@/services/_types/campaigns';
import { JobStatus } from '@/services/_types/dashboard';

import { JobTitleCell, RefCell, StatusCell } from '../../sharedCells/SharedCells';
import { CAMPAIGN_JOBS_COLUMN_KEYS, CampaignJobsCell } from '../../types';
import { ManageCampaignJobsFormValues } from '../types';
import { BudgetCell } from './BudgetCell';

const ActionCell = ({ row }: CampaignJobsCell) => {
    const { values, setFieldValue } = useFormikContext<ManageCampaignJobsFormValues>();

    const status = row.original.state;
    const jobId = row.original.job_hash;

    const handleToggleStatus = () => {
        const newStatus = status === JobStatus.Active ? JobStatus.Paused : JobStatus.Active;

        const jobIndex = values.campaignJobs.findIndex((j) => j.job_hash === jobId);

        if (jobIndex !== -1) {
            setFieldValue(`campaignJobs[${jobIndex}].state`, newStatus);
        }
    };

    return (
        <Button variant={'text'} className="px-4" color={'secondary'} type="button" onClick={handleToggleStatus}>
            {status === JobStatus.Active && <Icon name={'pause'} size="lg" fill={1} />}
            {status === JobStatus.Paused && <Icon name={'play_arrow'} size="lg" fill={1} />}
        </Button>
    );
};

const getColumns = (priceModel: CostType): ColumnDef<CampaignJob>[] => [
    {
        id: 'action',
        cell: ActionCell,
    },
    {
        header: 'Job Title',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.TITLE,
        cell: JobTitleCell,
        enableSorting: false,
    },
    {
        header: 'Ref',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.REF,
        cell: RefCell,
        filterFn: 'arrIncludesSome',
        meta: {
            align: 'left',
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
        enableSorting: false,
    },
    {
        header: 'Status',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.STATUS,
        cell: StatusCell,
        filterFn: 'arrIncludesSome',
        meta: {
            headerProps: { className: 'w-[1%]' },
            cellProps: { className: 'w-[1%]' },
        },
        enableSorting: false,
    },
    {
        header: 'Bid ($)',
        accessorKey: CAMPAIGN_JOBS_COLUMN_KEYS.BID,
        cell: (props) => <BudgetCell {...props} priceModel={priceModel} basePath={'campaignJobs'} />,
        meta: {
            headerProps: { className: 'w-[1%] text-nowrap' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
        enableSorting: false,
    },
];

export const ManageCampaignJobsTable = ({ data, priceModel }: { data: CampaignJob[]; priceModel: CostType }) => {
    const columns = getColumns(priceModel);

    const { table } = useConfiguredTable({
        data,
        columns,
        enablePagination: false,
    });

    return (
        <div className="overflow-hidden rounded-lg border border-neutral-200">
            <DataTable table={table} />
        </div>
    );
};

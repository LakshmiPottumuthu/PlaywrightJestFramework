import React, { useMemo } from 'react';

import { DataTable, createSelectionColumn, useConfiguredTable } from '@cv-library/ui';
import { OnChangeFn, RowSelectionState } from '@tanstack/react-table';
import { ColumnDef } from '@tanstack/react-table';
import { useFormikContext } from 'formik';

import { CostType } from '@/app/campaigns/create/types';
import { CampaignJob } from '@/services/_types/campaigns';

import { JobTitleCell, RefCell, StatusCell } from '../../sharedCells/SharedCells';
import { CAMPAIGN_JOBS_COLUMN_KEYS } from '../../types';
import { ManageCampaignJobsFormValues } from '../types';
import { BudgetCell } from './BudgetCell';

const getColumns = (priceModel: CostType): ColumnDef<CampaignJob>[] => [
    createSelectionColumn<CampaignJob>(),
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
        cell: (props) => (
            <BudgetCell
                {...props}
                priceModel={priceModel}
                basePath={'draftJobs'}
                selectionFieldName="selectedDraftJobIds"
            />
        ),
        meta: {
            headerProps: { className: 'w-[1%] text-nowrap' },
            cellProps: { className: 'w-[1%] text-nowrap' },
        },
        enableSorting: false,
    },
];

export const AddDraftJobsTable = ({ data, priceModel }: { data: CampaignJob[]; priceModel: CostType }) => {
    const { values, setFieldValue } = useFormikContext<ManageCampaignJobsFormValues>();
    const columns = getColumns(priceModel);

    const rowSelection = useMemo(() => {
        const selection: Record<string, boolean> = {};
        if (values.selectedDraftJobIds && Array.isArray(values.selectedDraftJobIds)) {
            values.selectedDraftJobIds.forEach((id: string) => {
                selection[id] = true;
            });
        }

        return selection;
    }, [values.selectedDraftJobIds]);

    const handleRowSelectionChange: OnChangeFn<RowSelectionState> = (updaterOrValue) => {
        const newSelectionMap = typeof updaterOrValue === 'function' ? updaterOrValue(rowSelection) : updaterOrValue;

        const selectedIds = Object.keys(newSelectionMap).filter((key) => newSelectionMap[key]);
        setFieldValue('selectedDraftJobIds', selectedIds);
    };

    const { table } = useConfiguredTable({
        data,
        columns,
        getRowId: (row) => row.job_hash,
        enableRowSelection: true,
        state: {
            rowSelection,
        },
        enablePagination: false,
        onRowSelectionChange: handleRowSelectionChange,
    });

    return (
        <div className="overflow-hidden rounded-lg border border-neutral-200">
            <DataTable table={table} />
        </div>
    );
};

import React from 'react';

import { DataTable, Divider, Icon, useConfiguredTable } from '@cv-library/ui';
import { OnChangeFn, RowSelectionState } from '@tanstack/react-table';
import { useFormikContext } from 'formik';

import { cn } from '@/_lib/utils';
import { useGetDraftJobs } from '@/services/job-ads/job-ads.queries';

import type { CreateManualCampaignForm } from '../../../manual/types';
import EmptyContent from './EmptyContent';
import { columns } from './columns';

const ManualJobSelection = () => {
    const { values, setFieldValue, errors, touched } = useFormikContext<CreateManualCampaignForm>();
    const { data: jobs = [], isLoading: loading, isError } = useGetDraftJobs();

    const rowSelection = React.useMemo(() => {
        const selection: Record<string, boolean> = {};

        if (values.selectedJobIds && Array.isArray(values.selectedJobIds)) {
            values.selectedJobIds.forEach((id) => {
                selection[id] = true;
            });
        }

        return selection;
    }, [values.selectedJobIds]);

    const handleRowSelectionChange: OnChangeFn<RowSelectionState> = (updaterOrValue) => {
        const newSelectionMap = typeof updaterOrValue === 'function' ? updaterOrValue(rowSelection) : updaterOrValue;

        const selectedIds = Object.keys(newSelectionMap).filter((key) => newSelectionMap[key]);

        setFieldValue('selectedJobIds', selectedIds);
    };

    const { table } = useConfiguredTable({
        data: jobs,
        columns,
        getRowId: (row) => row.hash,
        enableRowSelection: true,
        state: {
            rowSelection,
        },
        enablePagination: false,
        onRowSelectionChange: handleRowSelectionChange,
    });

    const availableJobs = jobs.length;
    const hasError = touched.selectedJobIds && typeof errors.selectedJobIds === 'string';

    if (loading) {
        return (
            <div className="gap-m flex flex-col items-center justify-center py-12">
                <Icon name="hourglass_empty" size="xxl" className="animate-spin" />
                <p className="text-body-subtle">Loading draft jobs...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="gap-m flex flex-col items-center justify-center py-12">
                <Icon name="error" size="xxl" className="text-error" />
                <p className="text-body-subtle">Failed to load draft jobs. Please try again.</p>
            </div>
        );
    }

    return (
        <>
            <div className="gap-m flex flex-col">
                <div className="gap-m flex items-center">
                    <Icon name="business_center" size="xxl" />
                    <h3 className="textsize-display-m font-display-primary">Add Jobs</h3>
                </div>
                <p className="textsize-body-m text-body-subtle">
                    Manually select jobs from your available draft jobs. Add minimum bids to each of your added jobs in
                    the next step.
                </p>
            </div>
            <Divider className="my-8" />
            <p className="font-body-secondary textsize-body-s mb-2">{`Available jobs (${availableJobs})`}</p>
            <DataTable
                table={table}
                emptyContent={<EmptyContent />}
                className={cn(hasError && 'border-error border', 'rounded-xl')}
            />
        </>
    );
};

export default ManualJobSelection;

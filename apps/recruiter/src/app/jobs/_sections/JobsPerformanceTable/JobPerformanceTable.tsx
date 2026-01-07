import React from 'react';

import { useRouter } from 'next/navigation';

import { DataTable, Pagination, PaginationInfo, TableToolbar, useConfiguredTable } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { ROUTES } from '@/constants/routes';
import { DashboardData, JobStatus, JobStatusType } from '@/services/_types/dashboard';
import { getPaginationDetails } from '@/utils';

import EmptyContent from './EmptyContent';
import { columns } from './columns';
import { JOB_COLUMN_KEYS } from './types';

interface JobPerformanceTableProps {
    dashboardData?: DashboardData;
}

const JobPerformanceTable = ({ dashboardData }: JobPerformanceTableProps) => {
    const jobsData = dashboardData?.jobs;
    const router = useRouter();

    const { table } = useConfiguredTable({
        data: jobsData,
        columns,
        onRowClick: (_, row) => router.push(ROUTES.JOBS.ID(row.original.job_hash)),
    });

    const tableState = table.getState();

    const statusFilter = table.getColumn(JOB_COLUMN_KEYS.STATUS)?.getFilterValue() as JobStatusType[] | undefined;

    const isShowingDraftsOnly = statusFilter?.length === 1 && statusFilter[0] === JobStatus.Draft;
    const isHidingExpired = statusFilter && !statusFilter?.includes(JobStatus.Expired) && !isShowingDraftsOnly;

    const handleHideExpiredChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const checked = event.target.checked;

        table.setColumnFilters((current) => {
            const other = current.filter((f) => f.id !== JOB_COLUMN_KEYS.STATUS);

            if (!checked) {
                return other;
            }

            return [
                ...other,
                { id: JOB_COLUMN_KEYS.STATUS, value: [JobStatus.Active, JobStatus.Paused, JobStatus.Draft] },
            ];
        });
    };
    const { pagination, totalRows } = getPaginationDetails(table);

    const handleDraftsOnlyChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const checked = event.target.checked;

        table.setColumnFilters((current) => {
            const other = current.filter((f) => f.id !== JOB_COLUMN_KEYS.STATUS);
            if (!checked) {
                return other;
            }

            return [...other, { id: JOB_COLUMN_KEYS.STATUS, value: [JobStatus.Draft] }];
        });
    };

    return (
        <div className={cn('mt-l rounded-lg shadow-md')}>
            <TableToolbar.Root table={table}>
                <TableToolbar.Header>
                    <TableToolbar.Title>All jobs</TableToolbar.Title>
                    <TableToolbar.Description>
                        <PaginationInfo
                            pageIndex={pagination.pageIndex}
                            totalItems={totalRows}
                            pageSize={pagination.pageSize}
                        />
                    </TableToolbar.Description>
                </TableToolbar.Header>
                <TableToolbar.Actions>
                    <TableToolbar.HideFilter
                        checked={isHidingExpired}
                        name="table-hide-filter"
                        onChange={handleHideExpiredChange}
                        label="Hide Expired"
                    />
                    <TableToolbar.HideFilter
                        checked={isShowingDraftsOnly}
                        name="table-hide-filter"
                        onChange={handleDraftsOnlyChange}
                        label="Drafts Only"
                    />
                    <TableToolbar.Search name="jobs-search" placeholder="Search Jobs" />
                </TableToolbar.Actions>
            </TableToolbar.Root>

            <DataTable table={table} emptyContent={<EmptyContent />} />

            <Pagination
                pageIndex={tableState.pagination.pageIndex}
                onPageChange={(page) => table.setPageIndex(page)}
                totalPages={table.getPageCount()}
                showFirstLast
            />
        </div>
    );
};

export default JobPerformanceTable;

'use client';

import { useRouter } from 'next/navigation';

import { DataTable, Pagination, PaginationInfo, TableToolbar, useConfiguredTable } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';
import { CampaignBudgetType, CampaignJob } from '@/services/_types/campaigns';
import { JobStatus, JobStatusType } from '@/services/_types/dashboard';
import { getPaginationDetails } from '@/utils';

import { getColumns } from './CampaignJobsColumns';
import { ManageCampaignJobsAction } from './manageCampaignJobsDialog/ManageCampaignJobsAction';
import { CAMPAIGN_JOBS_COLUMN_KEYS } from './types';

interface CampaignsListProps {
    campaignJobsData?: CampaignJob[];
    campaign_budget_type: CampaignBudgetType;
}

export default function CampaignJobsTable({ campaignJobsData, campaign_budget_type }: CampaignsListProps) {
    const router = useRouter();

    const data = campaignJobsData;
    const isEmpty = campaignJobsData?.length === 0;
    const columns = getColumns(campaign_budget_type);

    const { table } = useConfiguredTable({
        data,
        columns,
        onRowClick: (_, row) => router.push(ROUTES.JOBS.ID(row.original.job_hash)),
    });

    const statusFilter = table.getColumn(CAMPAIGN_JOBS_COLUMN_KEYS.STATUS)?.getFilterValue() as JobStatusType[];
    const { pagination, totalRows } = getPaginationDetails(table);

    const isHidingExpired = statusFilter && !statusFilter?.includes(JobStatus.Expired);
    const handleHideExpiredChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const checked = event.target.checked;

        table.setColumnFilters((current) => {
            const other = current.filter((f) => f.id !== CAMPAIGN_JOBS_COLUMN_KEYS.STATUS);

            if (!checked) {
                return other;
            }

            return [
                ...other,
                { id: CAMPAIGN_JOBS_COLUMN_KEYS.STATUS, value: [JobStatus.Active, JobStatus.Paused, JobStatus.Draft] },
            ];
        });
    };

    return (
        <div className="overflow-hidden rounded-l border border-gray-200 bg-white">
            <TableToolbar.Root table={table}>
                <TableToolbar.Header>
                    <TableToolbar.Title>Campaign Jobs</TableToolbar.Title>
                    <TableToolbar.Description>
                        <PaginationInfo
                            pageIndex={pagination.pageIndex}
                            totalItems={totalRows}
                            pageSize={pagination.pageSize}
                        />
                    </TableToolbar.Description>
                </TableToolbar.Header>

                {!isEmpty && (
                    <TableToolbar.Actions>
                        <TableToolbar.HideFilter
                            checked={isHidingExpired}
                            name="table-hide-filter"
                            onChange={handleHideExpiredChange}
                            label="Hide Expired"
                        />
                        <TableToolbar.Search name="jobs-search" />
                        <ManageCampaignJobsAction />
                    </TableToolbar.Actions>
                )}
            </TableToolbar.Root>

            <DataTable table={table} className="rounded-none! border-0!" />
            <Pagination
                pageIndex={pagination.pageIndex}
                onPageChange={(page) => table.setPageIndex(page)}
                totalPages={table.getPageCount()}
                showFirstLast
            />
        </div>
    );
}

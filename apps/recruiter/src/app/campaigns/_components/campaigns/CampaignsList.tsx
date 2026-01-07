'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { DataTable, Pagination, PaginationInfo, TableToolbar, useConfiguredTable } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';
import { CampaignsData } from '@/services/_types/campaigns';
import { getPaginationDetails } from '@/utils';

import { CAMPAIGNS_COLUMN_KEYS, columns } from './CampaignsColumns';
import EmptyCampaigns from './EmptyCampaigns';
import CampaignsPriority from './priority/CampaignsPriority';

interface CampaignsListProps {
    campaignsData?: CampaignsData;
}

export default function CampaignsList({ campaignsData }: CampaignsListProps) {
    const [hideExpired, setHideExpired] = useState(false);

    const router = useRouter();

    const data = campaignsData?.campaigns;
    const isEmpty = campaignsData?.total === 0;

    const { table } = useConfiguredTable({
        data,
        columns,
        onRowClick: (_, row) => router.push(ROUTES.CAMPAIGNS.ID(row.original.hash)),
        initialState: {
            sorting: [
                {
                    id: CAMPAIGNS_COLUMN_KEYS.PRIORITY,
                    desc: false,
                },
            ],
            columnVisibility: {
                [CAMPAIGNS_COLUMN_KEYS.EXPIRED]: false,
            },
        },
    });

    const { pagination, totalRows } = getPaginationDetails(table);

    const handleHideChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const checked = e.target.checked;
        setHideExpired(checked);

        table.setColumnFilters((current) => {
            const other = current.filter((f) => f.id !== CAMPAIGNS_COLUMN_KEYS.EXPIRED);

            return checked ? [...other, { id: CAMPAIGNS_COLUMN_KEYS.EXPIRED, value: false }] : other;
        });
    };

    return (
        <div className="overflow-hidden rounded-l border border-gray-200 bg-white">
            <TableToolbar.Root table={table}>
                <TableToolbar.Header>
                    <TableToolbar.Title>My Campaigns</TableToolbar.Title>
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
                            checked={hideExpired}
                            label={hideExpired ? 'Show Expired' : 'Hide Expired'}
                            name="campaigns-hide-expired"
                            onChange={handleHideChange}
                        />
                        <TableToolbar.Search name="campaigns-search" />
                        <CampaignsPriority campaigns={campaignsData?.campaigns || []} />
                    </TableToolbar.Actions>
                )}
            </TableToolbar.Root>
            {isEmpty ? (
                <EmptyCampaigns />
            ) : (
                <>
                    <DataTable table={table} className="rounded-none! border-0!" />
                    <Pagination
                        pageIndex={pagination.pageIndex}
                        onPageChange={(page) => table.setPageIndex(page)}
                        totalPages={table.getPageCount()}
                        showFirstLast
                    />
                </>
            )}
        </div>
    );
}

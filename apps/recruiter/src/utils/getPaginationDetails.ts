import { Table } from '@tanstack/react-table';

export const getPaginationDetails = <TData>(table: Table<TData>) => {
    const tableState = table.getState();

    const totalRows = table.getFilteredRowModel().rows.length;

    const { pagination } = tableState || {};
    const startItem = totalRows > 0 ? pagination.pageIndex * pagination.pageSize + 1 : 0;
    const endItem = Math.min((pagination.pageIndex + 1) * pagination.pageSize, totalRows);

    return { endItem, startItem, pagination, totalRows };
};

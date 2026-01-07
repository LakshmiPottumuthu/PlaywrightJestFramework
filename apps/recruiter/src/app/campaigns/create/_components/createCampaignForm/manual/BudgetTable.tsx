'use client';

import React, { useEffect, useMemo, useRef } from 'react';

import { DataTable, Icon, InputCount, useConfiguredTable } from '@cv-library/ui';
import { CellContext, ColumnDef, createColumnHelper } from '@tanstack/react-table';
import { Field, FieldProps, useFormikContext } from 'formik';

import { useGetDraftJobs } from '@/services/job-ads/job-ads.queries';
import { formatDecimalValue } from '@/utils';
import { formatJobLocation } from '@/utils/jobUtils';

import { DEFAULT_CONFIG_INPUT, PRICE_MODEL_CONFIG } from '../../../_constants';
import { BidSettingsData, CreateManualCampaignForm, ManualFeedJob } from '../../../manual/types';

/* eslint-disable @typescript-eslint/no-explicit-any */

interface DisplayData {
    job_hash: string;
    bidValue: number;
    jobTitle: string;
    city: string;
    state: string;
    refID: string;
}

const JobTitleCell = ({ getValue, row }: CellContext<DisplayData, any>) => (
    <div className="gap-xs flex flex-col">
        <span className="textsize-body-m font-semibold">{getValue()}</span>
        <span className="text-body-subtle textsize-body-s gap-xxs flex items-center">
            <Icon name="location_on" color="text-placeholder" />
            {formatJobLocation(row.original.city, row.original.state)}
        </span>
    </div>
);

const RefCell = ({ getValue }: CellContext<DisplayData, any>) => <span className="textsize-body-s">{getValue()}</span>;

const BudgetCell = ({ row: { index } }: CellContext<DisplayData, any>) => {
    const nameField = `bidSettingsData[${index}].bidValue`;
    const { values, setFieldValue, setFieldTouched } = useFormikContext<CreateManualCampaignForm>();

    const bidValue = values.bidSettingsData[index]?.bidValue;

    return (
        <Field name={nameField} id={`${nameField}-id`}>
            {({ field, meta }: FieldProps) => {
                const touched = meta.touched;
                const ownError = meta.error;

                const crossError = touched && bidValue < PRICE_MODEL_CONFIG[values.priceModel].min;

                const error = touched && (!!ownError || crossError);
                const step = PRICE_MODEL_CONFIG[values.priceModel]?.step || 0;

                return (
                    <InputCount
                        {...field}
                        {...DEFAULT_CONFIG_INPUT}
                        onChange={(val) => {
                            const formatted = formatDecimalValue(val);
                            setFieldTouched(nameField, true, false);
                            setFieldValue(nameField, formatted, false);
                        }}
                        value={bidValue}
                        placeholder="$0.00"
                        step={step}
                        error={error}
                        className="w-full min-w-[100px]"
                    />
                );
            }}
        </Field>
    );
};

const getColumns = () => {
    const columnHelper = createColumnHelper<DisplayData>();

    return [
        columnHelper.accessor('jobTitle', {
            header: 'Job Title',
            meta: {
                headerProps: { className: 'w-[90%]' },
                cellProps: { className: 'w-[90%] text-nowrap' },
            },
            cell: JobTitleCell,
        }),
        columnHelper.accessor('refID', {
            header: 'Ref',
            meta: {
                align: 'left',
                headerProps: { className: 'w-[1%]' },
                cellProps: { className: 'w-[1%] text-nowrap' },
            },
            cell: RefCell,
        }),
        columnHelper.accessor('bidValue', {
            header: 'Bid ($)',
            meta: {
                headerProps: { className: 'w-[10%]' },
                cellProps: { className: 'w-[10%]' },
            },
            cell: BudgetCell,
        }),
    ] as ColumnDef<DisplayData, any>[];
};

const BudgetTable: React.FC = () => {
    const { setFieldValue, values, errors, touched } = useFormikContext<CreateManualCampaignForm>();

    const prevBidRef = useRef(values.bid);
    const columns = getColumns();

    const { data: allDraftJobs = [], isLoading } = useGetDraftJobs();

    const selectedJobs = useMemo(
        () => allDraftJobs.filter((job: ManualFeedJob) => values.selectedJobIds.includes(job.hash)),
        [allDraftJobs, values.selectedJobIds]
    );

    const selectedJobMap = useMemo(() => {
        const map = new Map<string, ManualFeedJob>();
        selectedJobs.forEach((job: ManualFeedJob) => map.set(job.hash, job));

        return map;
    }, [selectedJobs]);

    const validBidSettingsData = useMemo(
        () => values.bidSettingsData.filter((bid) => selectedJobMap.has(bid.job_hash)),
        [values.bidSettingsData, selectedJobMap]
    );

    useEffect(() => {
        const selectedHashes = selectedJobs.map((j: ManualFeedJob) => j.hash);
        const currentHashes = values.bidSettingsData.map((d) => d.job_hash);

        const hashesMatch =
            selectedHashes.length === currentHashes.length &&
            selectedHashes.every((h: string) => currentHashes.includes(h));

        if (!hashesMatch) {
            const updated: BidSettingsData[] = selectedJobs.map((job: ManualFeedJob) => {
                const existing = values.bidSettingsData.find((d) => d.job_hash === job.hash);

                return (
                    existing ?? {
                        job_hash: job.hash,
                        bidValue: values.bid || 0,
                    }
                );
            });

            setFieldValue('bidSettingsData', updated, false);
        }
    }, [selectedJobs, values.bidSettingsData, values.bid, setFieldValue]);

    useEffect(() => {
        if (prevBidRef.current === values.bid || errors.bid || values.bid <= 0) {
            return;
        }

        values.bidSettingsData.forEach((_, index) => {
            const fieldName = `bidSettingsData[${index}].bidValue`;
            const isTouched = touched.bidSettingsData?.[index]?.bidValue;

            if (!isTouched) {
                setFieldValue(fieldName, values.bid, false);
            }
        });

        prevBidRef.current = values.bid;
    }, [values.bid, values.bidSettingsData, errors.bid, touched.bidSettingsData, setFieldValue]);

    const displayData: DisplayData[] = useMemo(
        () =>
            validBidSettingsData.map((bid) => {
                const job = selectedJobMap.get(bid.job_hash)!;

                return {
                    job_hash: bid.job_hash,
                    bidValue: bid.bidValue,
                    jobTitle: job.title,
                    city: job.location.city || job.location.name || '',
                    state: job.location.state || '',
                    refID: job.refID || '',
                };
            }),
        [validBidSettingsData, selectedJobMap]
    );

    const { table } = useConfiguredTable({
        data: displayData,
        columns,
        enablePagination: false,
    });

    return <DataTable table={table} className="z-0" isLoading={isLoading} loadingRows={5} />;
};

BudgetTable.displayName = 'BudgetTable';

export default BudgetTable;

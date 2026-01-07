import React from 'react';

import { InputCount } from '@cv-library/ui';
import { CellContext } from '@tanstack/react-table';
import { Field, FieldProps, useFormikContext } from 'formik';

import { DEFAULT_CONFIG_INPUT, PRICE_MODEL_CONFIG } from '@/app/campaigns/create/_constants';
import { CostType } from '@/app/campaigns/create/types';
import { CampaignJob } from '@/services/_types/campaigns';
import { JobStatus } from '@/services/_types/dashboard';
import { formatDecimalValue } from '@/utils/formatDecimalValue';

import { ManageCampaignJobsFormValues } from '../types';

type BudgetCellProps = CellContext<CampaignJob, unknown> & {
    priceModel: CostType;
    basePath?: string;
    selectionFieldName?: keyof ManageCampaignJobsFormValues;
};

export const BudgetCell = ({ row: { index, original }, priceModel, basePath, selectionFieldName }: BudgetCellProps) => {
    const nameField = `${basePath}[${index}].bid_value`;
    const { setFieldValue, setFieldTouched, values } = useFormikContext<ManageCampaignJobsFormValues>();

    const step = PRICE_MODEL_CONFIG[priceModel]?.step || 0;

    const isPaused = original.state === JobStatus.Paused;

    const isSelected = selectionFieldName
        ? (values[selectionFieldName] as string[] | undefined)?.includes(original.job_hash)
        : true;

    const isEnabled = isSelected && !isPaused;

    return (
        <Field name={nameField}>
            {({ field, meta }: FieldProps) => {
                const touched = meta.touched;
                const error = touched && meta.error;

                return (
                    <InputCount
                        {...field}
                        {...DEFAULT_CONFIG_INPUT}
                        onChange={(val) => {
                            const formatted = formatDecimalValue(val);
                            setFieldTouched(nameField, true, false);
                            setFieldValue(nameField, formatted, false);
                        }}
                        value={field.value}
                        placeholder="$0.00"
                        error={!!error}
                        step={step}
                        className="w-full min-w-25"
                        disabled={!isEnabled}
                    />
                );
            }}
        </Field>
    );
};

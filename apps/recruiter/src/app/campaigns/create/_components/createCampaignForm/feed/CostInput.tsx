'use client';

import React from 'react';

import { Dropdown, InputCount, ListBoxOption } from '@cv-library/ui';
import { Field, FieldProps, useFormikContext } from 'formik';

import { formatDecimalValue } from '@/utils';

import {
    DEFAULT_CONFIG_INPUT,
    EXACT_COST_VALUE,
    MAX_COST_VALUE,
    MAX_NUMBER_CONST,
    MIN_COST_VALUE,
    MIN_NUMBER_CONST,
} from '../../../_constants';
import { CostDetails, CostFilterOption, CreateFeedCampaignForm } from '../../../feed/types';

/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */

export interface CostInputProps {
    label: string;
    name: string;
}

export type InputCountOption = 'min' | 'max' | 'exact';

const costOptions: ListBoxOption[] = [
    { label: 'No filter', value: CostFilterOption.NO_FILTER },
    { label: 'Between', value: CostFilterOption.BETWEEN },
    { label: 'Exact value', value: CostFilterOption.EXACT },
    { label: 'Outside', value: CostFilterOption.OUTSIDE },
];
const DEFAULT_VALUES: CostDetails = {
    costType: 'cpa',
    filterOption: CostFilterOption.NO_FILTER,
    min: MIN_COST_VALUE,
    max: MAX_COST_VALUE,
    exact: EXACT_COST_VALUE,
};

const CostInput: React.FC<CostInputProps> = ({ label, name }) => {
    const { values, setFieldValue, setFieldTouched } = useFormikContext<CreateFeedCampaignForm>();

    const updateInputCountHandler = (option: InputCountOption, newValue: number | string) => {
        const formatted = formatDecimalValue(newValue);
        setFieldValue(`costDetails.${option}`, formatted);
    };

    return (
        <div onClick={(e) => e.preventDefault()}>
            <label
                htmlFor={name}
                className={'text-body leading-s font-body-secondary textsize-body-s gap-xs flex flex-row items-center'}
            >
                {label}
                <span className="font-body-primary text-subtle">(Optional)</span>
            </label>
            <div className="gap-s flex flex-row items-center" id={name}>
                <div className="self-baseline">
                    <Dropdown
                        initialSelectedValue={
                            costOptions.find((option) => option.value === values.costDetails?.filterOption) ??
                            costOptions[0]
                        }
                        value={values.costDetails?.filterOption?.toString() ?? DEFAULT_VALUES.filterOption?.toString()}
                        name={name}
                        options={costOptions}
                        onChange={(e) => {
                            const val = e.target.value;
                            setFieldValue('costDetails.filterOption', val as unknown as CostFilterOption);
                        }}
                    />
                </div>
                {(values.costDetails?.filterOption === CostFilterOption.BETWEEN ||
                    values.costDetails?.filterOption === CostFilterOption.OUTSIDE) && (
                    <>
                        <Field name={`costDetails.min`} id={`${name}-min`}>
                            {({ field, meta }: FieldProps) => {
                                const touched = meta.touched;
                                const ownError = meta.error;

                                const minValue = Number(values.costDetails?.min) || 0;
                                const maxValue = Number(values.costDetails?.max) || 0;

                                let crossError = '';

                                if (touched && !isNaN(minValue) && !isNaN(maxValue) && minValue >= maxValue) {
                                    crossError = 'Less than Maximum';
                                }

                                const error = (touched && ownError) || crossError || '';

                                return (
                                    <InputCount
                                        {...field}
                                        {...DEFAULT_CONFIG_INPUT}
                                        onChange={(val) => {
                                            const min = Number(val) || 0;
                                            if (!isNaN(min) && !isNaN(maxValue) && min >= maxValue) {
                                                setFieldTouched('costDetails.max', false);
                                                setFieldTouched('costDetails.min', true);
                                            }

                                            updateInputCountHandler('min', val);
                                        }}
                                        max={(values.costDetails?.max ?? MAX_NUMBER_CONST) + 1}
                                        placeholder="$0.00"
                                        helperText="Min"
                                        value={values.costDetails?.min ?? 0}
                                        step={1}
                                        className={'w-1/2'}
                                        error={error}
                                    />
                                );
                            }}
                        </Field>
                        <Field name={`costDetails.max`} id={`${name}-max`}>
                            {({ field, meta }: FieldProps) => {
                                const touched = meta.touched;
                                const ownError = meta.error;

                                const minValue = Number(values.costDetails?.min) || 0;
                                const maxValue = Number(values.costDetails?.max) || 0;

                                let crossError = '';

                                if (touched && minValue === 0) {
                                    crossError = '';
                                }
                                if (touched && !isNaN(minValue) && !isNaN(maxValue) && maxValue <= minValue) {
                                    crossError = 'Less than Minimum';
                                }

                                const error = (touched && ownError) || crossError || '';

                                return (
                                    <InputCount
                                        {...field}
                                        {...DEFAULT_CONFIG_INPUT}
                                        onChange={(val) => {
                                            const max = Number(val) || 0;
                                            if (!isNaN(minValue) && !isNaN(max) && max <= minValue) {
                                                setFieldTouched('costDetails.min', false);
                                                setFieldTouched('costDetails.max', true);
                                            }

                                            updateInputCountHandler('max', val);
                                        }}
                                        value={values.costDetails?.max ?? 0}
                                        step={1}
                                        min={(values.costDetails?.min ?? MIN_NUMBER_CONST) - 1}
                                        helperText="Max"
                                        placeholder="$0.00"
                                        className={'w-1/2'}
                                        error={error}
                                    />
                                );
                            }}
                        </Field>
                    </>
                )}

                {values.costDetails?.filterOption === CostFilterOption.EXACT && (
                    <div>
                        <Field name={`costDetails.exact`} id={`${name}-exact`}>
                            {({ field, meta }: FieldProps) => {
                                const touched = meta.touched;
                                const ownError = meta.error;

                                const error = (touched && ownError) || '';

                                return (
                                    <InputCount
                                        {...field}
                                        {...DEFAULT_CONFIG_INPUT}
                                        onChange={(val) => {
                                            updateInputCountHandler('exact', val);
                                        }}
                                        placeholder="$0.00"
                                        value={values.costDetails?.exact ?? 0}
                                        step={1}
                                        error={error}
                                    />
                                );
                            }}
                        </Field>
                    </div>
                )}
            </div>
        </div>
    );
};
CostInput.displayName = 'CostInput';

export default CostInput;

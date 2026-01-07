import React from 'react';

import { Checkbox, Dropdown, Input } from '@cv-library/ui';
import { Field, FieldProps } from 'formik';

import { FormSection } from '../../_components';
import type { Pay } from '../../_types';

const periodOptions: { label: string; value: Pay['salaryPeriod'] }[] = [
    { value: 'hour', label: 'Hourly' },
    { value: 'day', label: 'Daily' },
    { value: 'week', label: 'Weekly' },
    { value: 'month', label: 'Monthly' },
    { value: 'annum', label: 'Yearly' },
];

const PaySection = () => (
    <FormSection
        headingProps={{
            iconName: 'money_bag',
            text: 'Pay',
        }}
    >
        <div>
            <div className="flex flex-col gap-4 min-[840px]:flex-row!">
                <div className="flex flex-1 flex-col gap-4">
                    <div className="flex flex-1 gap-4">
                        <Field name="minimum">
                            {({ field, form, meta }: FieldProps) => {
                                const error = meta.touched && meta.error ? meta.error : '';

                                return (
                                    <Input
                                        name={field.name}
                                        value={field.value}
                                        error={error}
                                        icon={{ name: 'attach_money', position: 'left', size: 'lg' }}
                                        label="Minimum"
                                        type="number"
                                        placeholder="e.g. 50,000"
                                        className="w-auto! max-w-[100px]! flex-1"
                                        onValueChange={(value) => {
                                            form.setFieldValue(field.name, value);
                                        }}
                                        onBlur={form.handleBlur}
                                        required
                                    />
                                );
                            }}
                        </Field>
                        <Field name="maximum">
                            {({ field, meta, form }: FieldProps) => {
                                const error = meta.touched && meta.error ? meta.error : '';

                                return (
                                    <Input
                                        name={field.name}
                                        value={field.value}
                                        error={error}
                                        icon={{ name: 'attach_money', position: 'left', size: 'lg' }}
                                        label="Maximum"
                                        type="number"
                                        placeholder="e.g. 75,000"
                                        className="w-auto! max-w-[100px]! flex-1"
                                        onValueChange={(value) => {
                                            form.setFieldValue(field.name, value);
                                        }}
                                        onBlur={form.handleBlur}
                                        required
                                    />
                                );
                            }}
                        </Field>
                    </div>
                    <p>
                        Pay must be at least the{' '}
                        <a
                            href="https://www.dol.gov/general/topic/wages/minimumwage"
                            className="text-link underline"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            federal minimum wage
                        </a>
                    </p>
                </div>

                <Field name="salaryPeriod">
                    {({ field, meta }: FieldProps) => {
                        const error = meta.touched && meta.error ? meta.error : '';

                        return (
                            <Dropdown
                                {...field}
                                error={error}
                                label="Per"
                                options={periodOptions}
                                initialSelectedValue={periodOptions.find(({ value }) => value === field.value)}
                            />
                        );
                    }}
                </Field>
            </div>
        </div>
        <Field name="displaySalary" type="checkbox">
            {({ field }: FieldProps) => (
                <Checkbox {...field}>Display salary to candidates (recommended for more applications)</Checkbox>
            )}
        </Field>
    </FormSection>
);

export default PaySection;

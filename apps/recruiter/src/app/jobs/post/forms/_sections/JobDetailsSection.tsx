import React from 'react';

import { Input, OptionsGroup } from '@cv-library/ui';
import { Field, type FieldProps } from 'formik';

import { FormSection } from '../../_components';
import JobTitleLookup from '../../_components/JobTitleLookup';
import type { JobDetails } from '../../_types';

const contractTypes: { label: string; value: JobDetails['contractType']; icon?: string }[] = [
    { label: 'Permanent', value: 'Permanent', icon: 'business_center' },
    { label: 'Contract', value: 'Contract', icon: 'handshake' },
    { label: 'Temporary', value: 'Temporary', icon: 'avg_pace' },
    { label: 'Part-time', value: 'Part Time', icon: 'compare_arrows' },
];

const JobDetailsSection = () => (
    <FormSection
        headingProps={{
            iconName: 'business_center',
            text: 'Job Details',
        }}
    >
        <Field name="jobTitle">
            {({ field, meta }: FieldProps) => {
                const error = meta.touched && meta.error ? meta.error : '';

                return <JobTitleLookup {...field} error={error} />;
            }}
        </Field>
        {/* w-fit is used to make sure the field only takes the necessary width. Otherwise, selection value resets on each click outside of this - bad UX for smaller screens */}
        <label className="text-body flex w-fit flex-col gap-2 font-semibold">
            Contract Type
            <Field name="contractType">
                {({ field, form }: FieldProps) => (
                    // Workaround to apply different font weights based on whether the radio is selected or not - without updating ui-system
                    <div className="[&_label]:font-normal [&_label:has(input:checked)]:font-semibold">
                        <OptionsGroup
                            variant="button"
                            orientation="horizontal"
                            options={contractTypes}
                            value={`${field.value}`}
                            onChange={(val) => form.setFieldValue(field.name, val)}
                            type="radio"
                            name={field.name}
                        />
                    </div>
                )}
            </Field>
        </label>
        <Field name="jobReference">
            {({ field, meta }: FieldProps) => {
                const error = meta.touched && meta.error ? meta.error : '';

                return <Input {...field} error={error} optionalTag label="Job Reference" placeholder="e.g. JOB-123" />;
            }}
        </Field>
    </FormSection>
);

export default JobDetailsSection;

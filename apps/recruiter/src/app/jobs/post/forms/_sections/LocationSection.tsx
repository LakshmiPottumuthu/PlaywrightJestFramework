import React from 'react';

import { Dropdown } from '@cv-library/ui';
import { Field, FieldProps } from 'formik';

import US_STATES from '@/constants/usStates';

import { FormSection } from '../../_components';
import LocationLookup from '../../_components/LocationLookup';

const LocationSection = () => (
    <FormSection
        headingProps={{
            iconName: 'location_on',
            text: 'Location',
        }}
    >
        <Field name="usState">
            {({ field, form, meta }: FieldProps) => {
                const error = meta.touched && meta.error ? meta.error : '';

                const handleStateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                    field.onChange(e);
                    form.setFieldValue('townCityZIP', '');
                    form.setFieldValue('locationHash', '');
                };

                return (
                    <Dropdown
                        {...field}
                        onChange={handleStateChange}
                        error={error}
                        leadingIcon="search"
                        trailingIcon="search"
                        label="US State"
                        placeholder="Start typing or select from the list"
                        options={US_STATES.map((usState) => ({ label: usState, value: usState }))}
                    />
                );
            }}
        </Field>
        <Field name="townCityZIP">
            {({ field, meta, form }: FieldProps) => {
                const error = meta.touched && meta.error ? meta.error : '';

                return (
                    <LocationLookup
                        {...field}
                        error={error}
                        onSelect={(e) => {
                            form.setFieldValue('locationHash', e.option.value);
                        }}
                        disabled={!form.values.usState}
                    />
                );
            }}
        </Field>
    </FormSection>
);

export default LocationSection;

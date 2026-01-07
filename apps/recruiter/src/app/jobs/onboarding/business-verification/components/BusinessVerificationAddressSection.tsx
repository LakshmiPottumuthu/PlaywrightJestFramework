'use client';

import { useFormikContext } from 'formik';

import { CompanyAddressSection } from '@/app/_shared/CompanyAddressSection';

import { BusinessVerificationFormValues } from '../types';

export function BusinessVerificationAddressSection() {
    const { values, handleChange, errors, touched, handleBlur } = useFormikContext<BusinessVerificationFormValues>();

    return (
        <CompanyAddressSection
            values={{
                addressLine1: values.addressLine1,
                addressLine2: values.addressLine2,
                city: values.city,
                state: values.state,
                zipCode: values.zipCode,
            }}
            errors={errors}
            touched={touched}
            onBlur={handleBlur}
            onChange={handleChange}
        />
    );
}

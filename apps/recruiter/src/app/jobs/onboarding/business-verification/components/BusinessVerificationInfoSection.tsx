'use client';

import { useFormikContext } from 'formik';

import { CompanyInfoSection, InfoValues } from '@/app/_shared/CompanyInfoSection';

import { BusinessVerificationFormValues } from '../types';

export function BusinessVerificationInfoSection() {
    const { values, handleChange, handleBlur, setFieldValue, errors, touched } =
        useFormikContext<BusinessVerificationFormValues>();

    const infoValues: InfoValues = {
        companyName: values.companyName,
        companyPhoneNumber: values.companyPhoneNumber,
        companyWebsite: values.companyWebsite,
        noWebsite: values.noWebsite,
    };

    const handleCheckboxChange = () => {
        setFieldValue('noWebsite', !values.noWebsite);
    };

    return (
        <CompanyInfoSection
            values={infoValues}
            onChange={handleChange}
            onBlur={handleBlur}
            onCheckboxChange={handleCheckboxChange}
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            description="Please provide accurate details about your company. This information will be used by our experts to
                verify your business. You can’t post a job until verification is complete."
        />
    );
}

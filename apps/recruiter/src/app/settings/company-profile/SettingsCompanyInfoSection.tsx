'use client';

import { useFormikContext } from 'formik';

import { CompanyInfoSection, InfoValues } from '@/app/_shared/CompanyInfoSection';

import { SettingsCompanyFormValues } from './_types';

export function CompanySettingsInfoSection() {
    const { values, handleChange, handleBlur, setFieldValue, errors, touched } =
        useFormikContext<SettingsCompanyFormValues>();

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
            description="Please provide accurate details about your company. This information will be visible to job seekers."
            setFieldValue={setFieldValue}
        />
    );
}

'use client';

import { Input } from '@cv-library/ui';

export type InfoValues = {
    companyName: string;
    companyPhoneNumber?: string;
    companyPhoneNumberFormatted?: string;
    companyWebsite?: string;
    noWebsite?: boolean;
};

interface CompanyInfoSectionProps {
    values: InfoValues;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onCheckboxChange?: (value: string | string[]) => void;
    errors?: Partial<Record<keyof InfoValues, string>>;
    touched?: Partial<Record<keyof InfoValues, boolean>>;
    setFieldValue: <K extends keyof InfoValues>(field: K, value: InfoValues[K]) => void;
    description: string;
}

export function CompanyInfoSection({
    values,
    onChange,
    onBlur,
    errors,
    touched,
    description,
    setFieldValue,
}: CompanyInfoSectionProps) {
    return (
        <div className="gap-l flex flex-col">
            <p className="textsize-body-m text-body-subtle">{description}</p>
            <Input
                name="companyName"
                label="Company Name"
                placeholder="e.g. company name"
                value={values.companyName || ''}
                onChange={onChange}
                onBlur={onBlur}
                required
                // eslint-disable-next-line no-undefined
                error={touched?.companyName && errors?.companyName ? errors.companyName : undefined}
            />
            <Input
                name="companyPhoneNumber"
                label="Company Phone Number"
                placeholder="e.g. 555-0100"
                optionalTag
                value={values.companyPhoneNumber || ''}
                onChange={onChange}
                onBlur={onBlur}
                phoneTypeProps={{
                    isPhoneType: true,
                    phoneCountry: 'US',
                    onPhoneChange: (e164) => {
                        setFieldValue('companyPhoneNumberFormatted', e164 ?? '');
                    },
                }}
            />
            {/* TODO: bring back after MVP*/}
            {/* <Input
                name="companyWebsite"
                label="Company Website"
                placeholder="e.g. www.company.com"
                value={values.companyWebsite || ''}
                onChange={onChange}
                onBlur={onBlur}
                error={touched?.companyWebsite && errors?.companyWebsite ? errors.companyWebsite : undefined}
                optionalTag
            />

            <OptionsGroup
                options={[{ label: "My company doesn't have a website", value: 'noWebsite' }]}
                orientation="vertical"
                variant="classic"
                type="checkbox"
                onChange={(val) => onCheckboxChange?.(val)}
                value={values.noWebsite ? ['noWebsite'] : []}
            /> */}
        </div>
    );
}

'use client';

import { Dropdown, Input } from '@cv-library/ui';

import US_STATES from '@/constants/usStates';

type AddressValues = {
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    zipCode?: string;
};

interface CompanyAddressSectionProps {
    values: AddressValues;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    errors?: Partial<Record<keyof AddressValues, string>>;
    touched?: Partial<Record<keyof AddressValues, boolean>>;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

export function CompanyAddressSection({ values, onChange, errors, touched, onBlur }: CompanyAddressSectionProps) {
    return (
        <div className="gap-l flex flex-col">
            <h2 className="textsize-heading-s font-semibold">
                Company Address <span className="text-body-subtle textsize-body-s font-regular">(Optional)</span>
            </h2>

            <Input
                name="addressLine1"
                label="Address Line 1"
                placeholder="e.g. 123 Main Street"
                value={values.addressLine1 || ''}
                onBlur={onBlur}
                onChange={onChange}
                // eslint-disable-next-line no-undefined
                error={touched?.addressLine1 && errors?.addressLine1 ? errors.addressLine1 : undefined}
            />
            <Input
                name="addressLine2"
                label="Address Line 2"
                placeholder="Apartment, suite, or unit"
                value={values.addressLine2 || ''}
                onBlur={onBlur}
                onChange={onChange}
                // eslint-disable-next-line no-undefined
                error={touched?.addressLine2 && errors?.addressLine2 ? errors.addressLine2 : undefined}
            />
            <Input
                name="city"
                label="Town or City"
                placeholder="e.g. Boston"
                value={values.city || ''}
                onBlur={onBlur}
                onChange={onChange}
                // eslint-disable-next-line no-undefined
                error={touched?.city && errors?.city ? errors.city : undefined}
            />
            <Dropdown
                name="state"
                label="State"
                onChange={onChange}
                trailingIcon="search"
                placeholder="Start typing or select from the list"
                options={US_STATES.map((usState) => ({ label: usState, value: usState }))}
                value={values.state || ''}
                // eslint-disable-next-line no-undefined
                error={touched?.state && errors?.state ? errors.state : undefined}
            />
            <Input
                name="zipCode"
                label="ZIP Code"
                placeholder="e.g. 02108"
                value={values.zipCode || ''}
                onBlur={onBlur}
                onChange={onChange}
                // eslint-disable-next-line no-undefined
                error={touched?.zipCode && errors?.zipCode ? errors.zipCode : undefined}
            />
        </div>
    );
}

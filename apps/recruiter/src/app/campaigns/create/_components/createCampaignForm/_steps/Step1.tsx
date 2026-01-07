import { Input } from '@cv-library/ui';
import { Field, type FieldProps } from 'formik';

import CampaignPageTitle from '../../CampaignPageTitle';

export const Step1 = () => (
    <>
        <CampaignPageTitle
            icon="campaign"
            title="Campaign Details"
            description="Provide campaign details below to set up your campaign."
        />
        <div className="gap-xl flex flex-col">
            <Field name="name" id="name">
                {({ field, meta, form }: FieldProps) => {
                    const error = meta.touched && meta.error ? meta.error : '';

                    return (
                        <Input
                            {...field}
                            error={error}
                            label="Campaign Name"
                            helperText="Must be unique for this client"
                            placeholder="e.g. Tech Hiring NY Q4 2025"
                            onBlur={(e) => {
                                form.setFieldValue(field.name, e.target.value.trim());
                            }}
                        />
                    );
                }}
            </Field>
        </div>
    </>
);

export default Step1;

import React, { useEffect } from 'react';

import { useSession } from 'next-auth/react';

import { Input } from '@cv-library/ui';
import { Field, FieldProps, useFormikContext } from 'formik';

import { FormSection } from '../../_components';

const ApplicationDetailsSection = () => {
    const { setFieldValue } = useFormikContext();
    const { data: session } = useSession();

    useEffect(() => {
        if (session?.user?.email) setFieldValue('contactName', session.user.email);
    }, [session?.user?.email, setFieldValue]);

    return (
        <FormSection
            headingProps={{
                iconName: 'contact_page',
                text: 'Application Details',
            }}
        >
            <Field name="contactName" id="contactName">
                {({ field, meta }: FieldProps) => {
                    const error = meta.touched && meta.error ? meta.error : '';

                    return (
                        <Input
                            {...field}
                            error={error}
                            label="Contact Name"
                            hintDescription="This will be the display name on the job advert"
                            placeholder="Joe Bloggs"
                            optionalTag
                        />
                    );
                }}
            </Field>
        </FormSection>
    );
};

export default ApplicationDetailsSection;

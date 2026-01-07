import React from 'react';

import { RichTextEditor } from '@cv-library/ui/components/RichTextEditor';
import { Field, FieldProps } from 'formik';

import { FormSection } from '../../_components';

const DetailedDescriptionSection = () => (
    <FormSection
        headingProps={{
            iconName: 'article',
            text: 'Detailed Description',
        }}
    >
        <Field name="jobDescription" id="jobDescription">
            {({ field, meta, form }: FieldProps) => {
                const error = meta.touched && meta.error ? meta.error : '';
                const wordCountError = (meta.touched && form.getFieldMeta('jobDescriptionWordCount').error) || '';

                const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                    form.setFieldValue(field.name, e.target.value);
                    field.onChange(e);
                };
                const onWordCountChange = (wordCount: number) => {
                    form.getFieldMeta('jobDescriptionWordCount');
                    form.setFieldValue('jobDescriptionWordCount', wordCount);
                };

                return (
                    <RichTextEditor
                        {...field}
                        initialValue={field.value}
                        onChange={onChange}
                        error={error || wordCountError}
                        label="Job Description"
                        wordCountProps={{ enabled: true, onChange: onWordCountChange }}
                        hintDescription="Include all details of this role, any required qualifications and experience, as well as what is expected of the candidate"
                    />
                );
            }}
        </Field>
    </FormSection>
);

export default DetailedDescriptionSection;

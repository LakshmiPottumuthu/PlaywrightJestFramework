import React from 'react';

import { Input, InputProps } from '@cv-library/ui';
import { Field, FieldProps } from 'formik';

import { getInputVariant } from '@/_lib/cssUtils';

interface FormFieldProps {
    name: string;
    label: string;
    showClearIcon?: boolean;
    inputProps?: Partial<Omit<InputProps, 'name' | 'label' | 'onBlur'>>;
    validate?: (value: string) => string | Promise<string | void> | undefined;
}

const FormField: React.FC<FormFieldProps> = ({ name, label, showClearIcon = true, inputProps, validate }) => {
    const { type, ...rest } = inputProps ?? {};

    return (
        <Field name={name} id={`${name}-field-${type}-id`} validate={validate}>
            {({ field, meta, form }: FieldProps) => {
                const error = meta.touched && meta.error ? meta.error : '';

                return (
                    <Input
                        {...(showClearIcon && {
                            icon: {
                                name: 'close',
                                position: 'right',
                                onClick: () => {
                                    form.setFieldValue(name, '');
                                },
                            },
                        })}
                        label={label}
                        placeholder=""
                        textSize="sm"
                        error={error}
                        variant={getInputVariant({
                            touched: meta.touched,
                            error: !!meta.error,
                        })}
                        type={type}
                        {...field}
                        {...rest}
                    />
                );
            }}
        </Field>
    );
};

FormField.displayName = 'FormField';

export default FormField;

'use client';

import React from 'react';

import { Button, Input } from '@cv-library/ui';
import { Field, FieldProps, Form, Formik } from 'formik';
import * as Yup from 'yup';

import { getInputVariant } from '@/_lib/cssUtils';
import { cn } from '@/_lib/utils';

import { BusinessDetailsValidationSchemaT, FormValuesI, PersonalDetailsValidationSchemaT } from '../_types';

interface PersonalDetailsPageProps {
    validationSchema:
        | Yup.ObjectSchema<PersonalDetailsValidationSchemaT, Yup.AnyObject, PersonalDetailsValidationSchemaT, ''>
        | Yup.ObjectSchema<BusinessDetailsValidationSchemaT, Yup.AnyObject, BusinessDetailsValidationSchemaT, ''>;
    initialValues: FormValuesI;
    onSubmit: (values: FormValuesI) => void;
}

const PersonalDetailsPage: React.FC<PersonalDetailsPageProps> = ({ validationSchema, initialValues, onSubmit }) => (
    <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        validateOnMount={true}
        validateOnChange={true}
    >
        {({ isValid, handleSubmit }) => (
            <Form className={'gap-xl flex w-full flex-col'} onSubmit={(e) => e.preventDefault()}>
                <div className="gap-s flex w-full flex-row items-center justify-start">
                    <span className="textsize-body-l text-body font-semibold">{"What's your full name?"}</span>
                </div>
                <Field name="firstName" id="firstName">
                    {({ field, meta }: FieldProps) => {
                        const error = meta.touched && meta.error ? meta.error : '';

                        return (
                            <Input
                                {...field}
                                label="First Name"
                                placeholder="e.g. John"
                                textSize="sm"
                                error={error}
                                variant={getInputVariant({
                                    touched: meta.touched,
                                    error: !!meta.error,
                                })}
                            />
                        );
                    }}
                </Field>

                <Field name="lastName" id="lastName">
                    {({ field, meta }: FieldProps) => {
                        const error = meta.touched && meta.error ? meta.error : '';

                        return (
                            <Input
                                {...field}
                                label="Last Name"
                                placeholder="e.g. Doe"
                                textSize="sm"
                                error={error}
                                variant={getInputVariant({
                                    touched: meta.touched,
                                    error: !!meta.error,
                                })}
                            />
                        );
                    }}
                </Field>

                <div className="gap-s flex w-full flex-col self-stretch">
                    <Button
                        variant="filled"
                        type="button"
                        onClick={() => {
                            handleSubmit();
                        }}
                        className={cn('w-full')}
                        disabled={!isValid}
                        aria-disabled={!isValid}
                        color="secondary"
                    >
                        Continue
                    </Button>
                    <span className="textsize-body-s text-body-subtle text-center! leading-5 font-normal">
                        {"We'll use this as your profile name."}
                    </span>
                </div>
            </Form>
        )}
    </Formik>
);

PersonalDetailsPage.displayName = 'PersonalDetailsPage';

export default PersonalDetailsPage;

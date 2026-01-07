'use client';

import React, { useState } from 'react';

import { Button, Input, TabProps, TabWrapper } from '@cv-library/ui';
import { Field, FieldProps, Form, Formik, FormikHelpers } from 'formik';
import * as Yup from 'yup';

import { getInputVariant } from '@/_lib/cssUtils';
import { cn } from '@/_lib/utils';

import {
    BusinessDetailsValidationSchemaT,
    FormValuesI,
    JobReferenceType,
    PersonalDetailsValidationSchemaT,
} from '../_types';

const optionsItems: Omit<TabProps, 'size' | 'variant'>[] = [
    {
        label: 'Business',
        icon: 'business_center',
        color: 'secondary',
        iconProps: {
            size: 'xl',
        },
        className: 'font-semibold',
    },
    {
        label: 'Individual',
        icon: 'person',
        color: 'secondary',
        iconProps: {
            size: 'xl',
        },
        className: 'font-semibold',
    },
];

const optionVariant: Record<JobReferenceType, number> = {
    business: 0,
    individual: 1,
};

const jobOptionVariant: Record<number, JobReferenceType> = {
    0: 'business',
    1: 'individual',
};

interface BusinessDetailsPageProps {
    onGoBackHandler: () => void;
    validationSchema:
        | Yup.ObjectSchema<PersonalDetailsValidationSchemaT, Yup.AnyObject, PersonalDetailsValidationSchemaT, ''>
        | Yup.ObjectSchema<BusinessDetailsValidationSchemaT, Yup.AnyObject, BusinessDetailsValidationSchemaT, ''>;
    initialValues: FormValuesI;
    onSubmit: (values: FormValuesI, formikHelpers: FormikHelpers<FormValuesI>) => Promise<void>;
}

const BusinessDetailsPage: React.FC<BusinessDetailsPageProps> = ({ validationSchema, initialValues, onSubmit }) => {
    const [option, setOption] = useState<JobReferenceType>('business');

    const optionChangeHandler = (index: number) => {
        if (index === 0) {
            setOption('business');
        } else {
            setOption('individual');
        }
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
            validateOnMount={true}
            validateOnChange={true}
        >
            {({ isValid, isSubmitting, handleSubmit, setFieldValue, setFieldTouched }) => (
                <Form className={'gap-xl flex w-full flex-col'} onSubmit={(e) => e.preventDefault()}>
                    <div className="w-full">
                        <span className="textsize-heading-m text-body leading-[32px] font-semibold not-italic">
                            {"I'm posting as..."}
                        </span>
                    </div>

                    <div className="flex w-full justify-between">
                        <Field name="jobReferenceOption" value={option}>
                            {({ form, field }: FieldProps) => (
                                <TabWrapper
                                    items={optionsItems}
                                    activeIndex={optionVariant[option]}
                                    onChange={(index) => {
                                        form.setFieldValue(field.name, jobOptionVariant[index]);
                                        optionChangeHandler(index);
                                    }}
                                    orientation="horizontal"
                                    fullWidth={true}
                                    size="md"
                                    variant="filled"
                                    className="p-xxs textsize-heading-s gap-s"
                                />
                            )}
                        </Field>
                    </div>

                    <div className="min-h-[105px] w-full">
                        {option === 'business' && (
                            <Field name="displayName">
                                {({ field, meta }: FieldProps) => {
                                    const error = meta.touched && meta.error ? meta.error : '';

                                    return (
                                        <Input
                                            {...field}
                                            textSize="sm"
                                            error={error}
                                            label="What's your business name?"
                                            placeholder="e.g. Acme Landscaping"
                                            helperText="Shown on your job posts. You can change this later."
                                            variant={getInputVariant({
                                                touched: meta.touched,
                                                error: !!meta.error,
                                            })}
                                            icon={{
                                                name: 'cancel',
                                                position: 'right',
                                                fill: 1,
                                                onClick: () => {
                                                    setFieldValue('displayName', '');
                                                    setFieldTouched('displayName', true);
                                                },
                                            }}
                                        />
                                    );
                                }}
                            </Field>
                        )}
                        {option === 'individual' && (
                            <Field name="displayName">
                                {({ field, meta }: FieldProps) => {
                                    const error = meta.touched && meta.error ? meta.error : '';

                                    return (
                                        <Input
                                            {...field}
                                            textSize="sm"
                                            error={error}
                                            label="What's your preferred display name?"
                                            placeholder="e.g. John Doe"
                                            helperText="Shown on your job posts and personal profile."
                                            variant={getInputVariant({
                                                touched: meta.touched,
                                                error: !!meta.error,
                                            })}
                                            icon={{
                                                name: 'cancel',
                                                position: 'right',
                                                fill: 1,
                                                onClick: () => {
                                                    setFieldValue('displayName', '');
                                                    setFieldTouched('displayName', true);
                                                },
                                            }}
                                        />
                                    );
                                }}
                            </Field>
                        )}
                    </div>

                    {/* Back/Submit buttons */}
                    <div className="gap-xs flex w-full flex-row items-start self-stretch">
                        <div className="w-full">
                            <Button
                                disabled={!isValid || isSubmitting}
                                className={cn('w-full')}
                                type="button"
                                onClick={() => {
                                    handleSubmit();
                                }}
                                color="secondary"
                                aria-disabled={!isValid || isSubmitting}
                            >
                                <span>{isSubmitting ? 'Submitting...' : 'Create Account'}</span>
                            </Button>
                        </div>
                    </div>
                </Form>
            )}
        </Formik>
    );
};

BusinessDetailsPage.displayName = 'BusinessDetailsPage';

export default BusinessDetailsPage;

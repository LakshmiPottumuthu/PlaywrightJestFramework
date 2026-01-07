'use client';

import React from 'react';

import { useRouter } from 'next/navigation';

import { Button, Icon, Input } from '@cv-library/ui';
import { Field, FieldProps, Form, Formik, FormikHelpers } from 'formik';

import { getInputVariant } from '@/_lib/cssUtils';
import { notify } from '@/_lib/notify';
import { cn } from '@/_lib/utils';
import { useAuthStoreSessionPersist } from '@/_store/auth/authStore';
import { ROUTES } from '@/constants/routes';

import { validationSchema as fullSchema } from '../_constants';
import { useCheckIfUserExists } from '../_hooks/useCheckIfUserExists';
import FormLayout from './FormLayout';

const divContainerClasses = 'flex w-full max-w-md flex-col items-start gap-l self-stretch';

const CreateAccountPageForm: React.FC = () => {
    const router = useRouter();
    const { updateCredentials } = useAuthStoreSessionPersist();
    const { isRegisteredUser } = useCheckIfUserExists();

    const formHandlerSubmit = async (
        values: { email: string; password: string },
        { setSubmitting, setFieldError }: FormikHelpers<{ email: string; password: string }>
    ) => {
        const userExists = await isRegisteredUser(values.email);
        if (userExists) {
            notify({
                message:
                    'It looks like you already have an account with this email. Please sign in or reset your password.',
                type: 'error',
            });
            setFieldError('email', 'This email is already registered. Please sign in instead.');
            setSubmitting(false);

            return;
        }

        updateCredentials({
            email: values.email,
            password: values.password,
        });
        router.push(ROUTES.REGISTER);
        setSubmitting(false);
    };

    return (
        <FormLayout className="gap-l">
            <div className="gap-s text-heading mb-xs flex flex-row items-center self-stretch">
                <Icon name="person_add" size="xl" fill={1} />
                <span className="textsize-heading-l leading-s font-heading font-semibold">Create an Account</span>
            </div>
            <Formik
                initialValues={{ email: '', password: '' }}
                validationSchema={fullSchema}
                onSubmit={formHandlerSubmit}
                validateOnMount={true}
                validateOnChange={true}
                initialTouched={{ email: false, password: false }}
            >
                {({ isValid, handleSubmit, isSubmitting, setFieldValue, setFieldTouched }) => (
                    <Form className={divContainerClasses} onSubmit={(e) => e.preventDefault()} autoComplete="on">
                        <Field name="email" id="email">
                            {({ field, meta }: FieldProps) => {
                                const error = meta.touched && meta.error ? meta.error : '';

                                return (
                                    <Input
                                        {...field}
                                        label="Work email"
                                        placeholder="e.g. email@company.com"
                                        textSize="sm"
                                        error={error}
                                        icon={{
                                            name: 'cancel',
                                            position: 'right',
                                            fill: 1,
                                            onClick: () => {
                                                setFieldValue('email', '');
                                                setFieldTouched('email', true);
                                            },
                                        }}
                                        autoComplete="username"
                                        variant={getInputVariant({ touched: meta.touched, error: !!meta.error })}
                                    />
                                );
                            }}
                        </Field>

                        <Field name="password" id="password">
                            {({ field, meta }: FieldProps) => {
                                const error = meta.touched && meta.error ? meta.error : '';

                                return (
                                    <Input
                                        {...field}
                                        type="password"
                                        label="Password"
                                        placeholder="Create a strong password"
                                        textSize="sm"
                                        helperText="Password must contain at least 6 characters"
                                        error={error}
                                        autoComplete="new-password"
                                        variant={getInputVariant({ touched: meta.touched, error: !!meta.error })}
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
                                disabled={!isValid || isSubmitting}
                                aria-disabled={!isValid || isSubmitting}
                                color="secondary"
                            >
                                Create Account
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </FormLayout>
    );
};

CreateAccountPageForm.displayName = 'CreateAccountPageForm';

export default CreateAccountPageForm;

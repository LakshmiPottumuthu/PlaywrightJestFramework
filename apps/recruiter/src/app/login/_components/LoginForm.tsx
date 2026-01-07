'use client';

import { useState } from 'react';
import React from 'react';

import Link from 'next/link';

import { Button, Icon, Input } from '@cv-library/ui';
import { Field, FieldProps, Form, Formik, FormikHelpers } from 'formik';

import { getInputVariant } from '@/_lib/cssUtils';
import { cn } from '@/_lib/utils';
import { useAuthStoreLocal, useAuthStoreSessionPersist } from '@/_store/auth/authStore';
import { CONTACT_EMAIL } from '@/constants/envConstants';

import { emailSchema, validationSchema } from '../_constants';
import { useCheckIfUserExists } from '../_hooks/useCheckIfUserExists';
import { useLoginHandlers } from '../_hooks/useLoginHandlers';
import type { LoginFormValues } from '../_types';
import FormLayout from './FormLayout';

const LoginForm: React.FC = () => {
    const [errorMsg, setErrorMsg] = useState('');
    const { isPending, loginHandlerAsync } = useLoginHandlers();
    const { loginStep, updateLoginStep } = useAuthStoreLocal();
    const { isRegisteredUser } = useCheckIfUserExists();

    // TODO: remove this after we have BE ready for forgot password flow in order to get user_hash by email
    const { updateCredentials } = useAuthStoreSessionPersist();

    const submitButtonText = () => `${loginStep === 'initLogin' ? 'Continue with email' : 'Sign in'}`;

    const onSubmitHandler = async (
        values: LoginFormValues,
        { setSubmitting, setTouched }: FormikHelpers<LoginFormValues>
    ) => {
        if (loginStep === 'initLogin') {
            setTouched({ email: true, password: false });
            const userExists = await isRegisteredUser(values.email);

            if (userExists) {
                updateLoginStep('login');
                setErrorMsg('');
            } else {
                setErrorMsg('Account not recognised, try again or create a new account.');
            }
        } else if (loginStep === 'login') {
            const { ok } = await loginHandlerAsync(values);

            // TODO:remove after forgot password flow is ready
            if (ok) {
                updateCredentials({ email: values.email, password: values.password });
            }
        }
        setSubmitting(false);
    };

    return (
        <FormLayout className="gap-l">
            {/* Email */}
            {loginStep === 'initLogin' && (
                <div className="gap-xs mb-xl flex flex-col text-center">
                    <h3 className="textsize-heading-l font-semibold">Welcome</h3>
                    <p className="textsize-body-m font-regular text-body-subtle">
                        Find great candidates — log in or get started now
                    </p>
                </div>
            )}

            {/* Password */}
            {loginStep === 'login' && (
                <div className="gap-s text-heading mb-xs flex flex-row items-center self-stretch">
                    <Icon name="login" size="xl" />
                    <span className="textsize-heading-l leading-s font-heading font-semibold">
                        Sign in to Resume-Library
                    </span>
                </div>
            )}

            <Formik<LoginFormValues>
                initialValues={{ email: '', password: '' }}
                validationSchema={loginStep === 'initLogin' ? emailSchema : validationSchema}
                onSubmit={onSubmitHandler}
                validateOnMount={false}
                initialTouched={{ email: false, password: false }}
            >
                {({ values, errors, touched, isSubmitting, setFieldTouched, setFieldValue }) => (
                    <Form className="gap-l flex w-full flex-col items-start self-stretch" noValidate autoComplete="on">
                        {/* Email */}
                        <Field name="email">
                            {({ field, meta }: FieldProps) => {
                                const error =
                                    errorMsg.length > 0 ? errorMsg : meta.touched && meta.error ? meta.error : '';

                                return (
                                    <Input
                                        {...field}
                                        type="email"
                                        label="Work Email"
                                        placeholder="e.g. email@company.com"
                                        variant={getInputVariant({
                                            error: !!errors.email,
                                            touched: !!touched.email,
                                        })}
                                        disabled={loginStep === 'login'}
                                        error={error}
                                        onBlur={(e) => {
                                            field.onBlur(e);
                                            setFieldTouched('email', true);
                                        }}
                                        onChange={(e) => {
                                            field.onChange(e);
                                            setErrorMsg('');
                                        }}
                                        icon={{
                                            name: 'cancel',
                                            position: 'right',
                                            fill: 1,
                                            onClick: () => {
                                                if (loginStep === 'login') {
                                                    updateLoginStep('initLogin');
                                                    setErrorMsg('');
                                                }
                                                setFieldValue('email', '');
                                                setErrorMsg('');
                                                setFieldTouched('email', true);
                                            },
                                        }}
                                        autoComplete="username"
                                    />
                                );
                            }}
                        </Field>

                        {/* Password */}
                        {loginStep === 'login' && (
                            <div className="gap-xs flex w-full flex-col">
                                <Field name="password">
                                    {({ field, meta }: FieldProps) => {
                                        const error = meta.touched && meta.error ? meta.error : '';

                                        return (
                                            <Input
                                                {...field}
                                                type="password"
                                                label="Password"
                                                placeholder="Enter your password"
                                                variant={getInputVariant({
                                                    error: !!errors.password,
                                                    touched: !!touched.password,
                                                })}
                                                error={error}
                                                onBlur={(e) => {
                                                    field.onBlur(e);
                                                    setFieldTouched('password', true);
                                                }}
                                                autoComplete="current-password"
                                            />
                                        );
                                    }}
                                </Field>
                                <span
                                    className={cn(
                                        'text-link textsize-body-s font-400 cursor-pointer underline select-none'
                                    )}
                                    onClick={() => updateLoginStep('forgotPassword')}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(ev) => {
                                        if (ev.key === 'Enter' || ev.key === ' ') {
                                            ev.preventDefault();
                                            ev.stopPropagation();
                                            updateLoginStep('forgotPassword');
                                        }
                                    }}
                                >
                                    {`I've forgotten my password`}
                                </span>
                            </div>
                        )}
                        {/* Buttons */}
                        <div className="gap-s flex flex-col self-stretch">
                            <Button
                                type="submit"
                                variant="filled"
                                color="secondary"
                                textColor="white"
                                className="w-full font-semibold text-white"
                                disabled={
                                    isPending ||
                                    isSubmitting ||
                                    (loginStep === 'initLogin'
                                        ? !values.email || !!errors.email
                                        : !values.email || !values.password || !!errors.password) ||
                                    errorMsg.length > 0
                                }
                            >
                                {submitButtonText()}
                            </Button>

                            {loginStep === 'initLogin' && (
                                <Button
                                    color="secondary"
                                    type="button"
                                    variant="outline"
                                    icon="add"
                                    iconSize="md"
                                    iconPosition="left"
                                    className="bg-white-0 text-on-action w-full"
                                    onClick={() => updateLoginStep('createAccount')}
                                >
                                    Create a new account
                                </Button>
                            )}
                        </div>
                        <div className={cn('flex w-full items-center justify-center gap-1 text-sm')}>
                            <span className={cn('text-body-subtle')}>Trouble signing in?</span>
                            <Link
                                target="_parent"
                                className="text-link"
                                href={`mailto:${CONTACT_EMAIL}?subject=${'Sign-in - Support'.replaceAll(' ', '%20')}`}
                            >
                                Contact Support
                            </Link>
                        </div>
                    </Form>
                )}
            </Formik>
        </FormLayout>
    );
};

LoginForm.displayName = 'LoginForm';

export default LoginForm;

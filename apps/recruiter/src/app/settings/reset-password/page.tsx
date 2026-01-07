'use client';

import React from 'react';

import { Button, Divider, Icon } from '@cv-library/ui';
import { Form, Formik, FormikHelpers } from 'formik';

import { notify } from '@/_lib/notify';
import { useResetPassword } from '@/services/auth/auth.queries';
import { handleMutationError } from '@/utils/handleErrors';

import FormField from '../../_shared/FormField';
import { useCheckCurrentPass } from './_hooks/useCheckCurrentPass';
import { ErrorMessages } from './constants';
import { formSchema } from './schemas';
import { ResetPasswordFormValues } from './types';

const INITIAL_VALUES: ResetPasswordFormValues = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
};

const PageResetPassword: React.FC = () => {
    const resetPasswordMutation = useResetPassword();
    const { checkPassword, isLoading: isLoadingCheckPass } = useCheckCurrentPass();

    const handleSubmit = async (
        values: ResetPasswordFormValues,
        { resetForm, setFieldError }: FormikHelpers<ResetPasswordFormValues>
    ) => {
        const isOldPasswordCorrect = await checkPassword(values.currentPassword);

        if (!isOldPasswordCorrect) {
            setFieldError('currentPassword', ErrorMessages.CURRENT_PASSWORD_INCORRECT);

            return;
        }

        await resetPasswordMutation.mutateAsync(
            {
                newPass: values.confirmPassword,
            },
            {
                onSuccess: () => {
                    resetForm();
                    notify({ message: 'The Password was changed successfully!', type: 'success' });
                },
                onError: (error) => {
                    handleMutationError(error);
                },
            }
        );
    };

    return (
        <Formik
            initialValues={INITIAL_VALUES}
            validationSchema={formSchema}
            onSubmit={handleSubmit}
            validateOnMount={true}
            validateOnChange={true}
            initialTouched={{ currentPassword: false, newPassword: false }}
        >
            {({ dirty, setFieldValue, values, setErrors, setFieldTouched }) => (
                <>
                    <Form className="gap-2xl py-xl m-auto flex flex-col xl:w-[687px]">
                        <div className="gap-l flex flex-col">
                            <div className="gap-m flex flex-col">
                                <span className="gap-s color-text-heading textsize-heading-l font-heading flex cursor-default flex-row items-center font-semibold">
                                    <Icon name="lock_reset" size="xxl" />
                                    Reset Password
                                </span>
                                <span className="text-body-subtle textsize-body-m leading-body-m">
                                    Use the form below to replace your existing password with a new one.
                                </span>
                            </div>
                            <FormField
                                name={'currentPassword'}
                                label={'Current password'}
                                inputProps={{
                                    type: 'password',
                                    icon: values.currentPassword
                                        ? {
                                              name: 'cancel',
                                              position: 'right',
                                              fill: 1,
                                              onClick: () => {
                                                  setFieldValue('currentPassword', '');
                                                  setFieldTouched('currentPassword', true);
                                              },
                                          }
                                        : // eslint-disable-next-line no-undefined
                                          undefined,
                                    autoComplete: 'off',
                                }}
                            />
                            <Divider />

                            <FormField
                                name={'newPassword'}
                                label={'New password'}
                                inputProps={{
                                    type: 'password',
                                    placeholder: 'Create a strong password',
                                    helperText: ErrorMessages.PASSWORD_MIN_LENGTH,
                                    icon: values.newPassword
                                        ? {
                                              name: 'cancel',
                                              position: 'right',
                                              fill: 1,
                                              onClick: () => {
                                                  setFieldValue('newPassword', '');
                                                  setFieldTouched('newPassword', true);
                                              },
                                          }
                                        : // eslint-disable-next-line no-undefined
                                          undefined,
                                    autoComplete: 'off',
                                }}
                            />

                            <FormField
                                name={'confirmPassword'}
                                label={'Confirm new password'}
                                inputProps={{
                                    type: 'password',
                                    placeholder: 'Confirm password',
                                    icon: values.confirmPassword
                                        ? {
                                              name: 'cancel',
                                              position: 'right',
                                              fill: 1,
                                              onClick: () => {
                                                  setFieldValue('confirmPassword', '');
                                                  setFieldTouched('confirmPassword', true);
                                              },
                                          }
                                        : // eslint-disable-next-line no-undefined
                                          undefined,
                                    autoComplete: 'off',
                                    onChange: (e) => {
                                        const { value, name } = e.target;
                                        setFieldValue(name, value, false);

                                        if (value && values.newPassword !== value) {
                                            setErrors({ [name]: ErrorMessages.PASSWORDS_MUST_MATCH });
                                        } else {
                                            setErrors({ [name]: '' });
                                            setFieldValue('confirmPassword', value, true);
                                        }
                                    },
                                }}
                            />
                            <div>
                                <Button
                                    disabled={!dirty || resetPasswordMutation.isPending || isLoadingCheckPass}
                                    color="secondary"
                                    type="submit"
                                    icon={<Icon name="lock_reset" />}
                                    iconPosition="left"
                                    iconSize="md"
                                >
                                    Update Password
                                </Button>
                            </div>
                        </div>
                    </Form>
                </>
            )}
        </Formik>
    );
};

PageResetPassword.displayName = 'PageResetPassword';

export default PageResetPassword;

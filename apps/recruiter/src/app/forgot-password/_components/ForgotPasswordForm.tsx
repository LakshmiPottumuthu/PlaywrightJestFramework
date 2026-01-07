'use client';

import React from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { Button } from '@cv-library/ui';
import { Form, Formik, FormikHelpers } from 'formik';

import { notify } from '@/_lib/notify';
import { cn } from '@/_lib/utils';
import { useAuthStoreLocal, useAuthStoreSessionPersist } from '@/_store/auth/authStore';
import FormField from '@/app/_shared/FormField';
import { formStyles } from '@/app/_shared/constants/formStyles';
import { useLoginHandlers } from '@/app/login/_hooks/useLoginHandlers';
import { ErrorMessages } from '@/app/settings/reset-password/constants';
import { REDIRECTS } from '@/constants/routes';
import { useResetPassword } from '@/services/auth/auth.queries';
import { handleMutationError } from '@/utils/handleErrors';

import { formSchema } from '../schemas';
import { ResetPasswordFormValues } from '../types';

const INITIAL_VALUES: ResetPasswordFormValues = {
    newPassword: '',
    confirmPassword: '',
};

const ForgotPasswordForm: React.FC = () => {
    const router = useRouter();
    const { loginHandlerAsync, isPending } = useLoginHandlers();
    const { userCredentials } = useAuthStoreSessionPersist();
    const { updateLoginStep } = useAuthStoreLocal();
    const resetPasswordMutation = useResetPassword();

    const onSubmit = async (
        values: ResetPasswordFormValues,
        { setSubmitting }: FormikHelpers<ResetPasswordFormValues>
    ) => {
        setSubmitting(true);
        // TODO: Update with email sent flow, also we need user_hash as reponse if the email was sent
        await new Promise((resolve) =>
            setTimeout(() => {
                resolve({ ok: true });

                return { ok: true };
            }, 1000)
        );

        // TODO: remove this after forgot password flow is done
        const { ok } = await loginHandlerAsync({
            email: userCredentials?.email ?? '',
            password: userCredentials?.password ?? '',
        });

        if (!isPending && ok) {
            // TODO: comment out this after forgot password flow is done
            // Clear stored credentials after successful password reset
            // updateCredentials({
            //     email: '',
            //     password: '',
            // });
            updateLoginStep('initLogin');

            await resetPasswordMutation.mutateAsync(
                {
                    newPass: values.confirmPassword,
                    // userHash: user_hash, // TODO: take user_hash from forgot password flow when BE is updated as well
                },
                {
                    onSuccess: () => {
                        setSubmitting(false);
                        notify({
                            message: 'Your password has been successfully reset.',
                            type: 'success',
                        });
                        router.push(REDIRECTS.TO_AFTER_LOGIN);
                    },
                    onError: (error) => {
                        handleMutationError(error);
                        setSubmitting(false);
                    },
                }
            );
        }

        setSubmitting(false);
    };

    return (
        <div className={formStyles.formContainer}>
            <div className={formStyles.form}>
                <Image
                    src={'/images/RL_logo_blue.svg'}
                    alt={'logo-image'}
                    width={240}
                    height={44}
                    priority
                    className="h-[30px] w-40 md:hidden"
                />
                <Formik
                    initialValues={INITIAL_VALUES}
                    validationSchema={formSchema}
                    onSubmit={onSubmit}
                    validateOnMount={true}
                    validateOnChange={true}
                >
                    {({ isValid, setFieldValue, setErrors, values, isSubmitting, submitForm: submitHandler }) => (
                        <Form className={'gap-xl flex w-full flex-col'} onSubmit={(e) => e.preventDefault()}>
                            <div className="gap-s flex w-full flex-row items-center justify-start">
                                <span className="textsize-body-l text-body font-semibold">Reset your password</span>
                            </div>

                            <FormField
                                name={'newPassword'}
                                label={'New password'}
                                showClearIcon={false}
                                inputProps={{
                                    type: 'password',
                                    placeholder: 'Create a strong password',
                                    helperText: ErrorMessages.PASSWORD_MIN_LENGTH,
                                }}
                            />
                            <FormField
                                name={'confirmPassword'}
                                showClearIcon={false}
                                label={'Confirm new password'}
                                inputProps={{
                                    type: 'password',
                                    placeholder: 'Confirm password',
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

                            <div className="gap-s flex w-full flex-col self-stretch">
                                <Button
                                    variant="filled"
                                    type="button"
                                    onClick={submitHandler}
                                    className={cn('w-full')}
                                    disabled={!isValid || isSubmitting}
                                    aria-disabled={!isValid || isSubmitting}
                                    color="secondary"
                                >
                                    Confirm new password
                                </Button>
                                <span className="textsize-body-s text-body-subtle text-center! leading-5 font-normal">
                                    Your old password will be replaced with this new password and you will be signed in
                                    to your Resume Library account.
                                </span>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

ForgotPasswordForm.displayName = 'ForgotPasswordForm';

export default ForgotPasswordForm;

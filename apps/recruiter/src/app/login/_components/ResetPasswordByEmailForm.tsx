'use client';

import React, { useCallback, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { Button } from '@cv-library/ui';
import { Form, Formik } from 'formik';

import { notify } from '@/_lib/notify';
import { useAuthStoreSessionPersist } from '@/_store/auth/authStore';
import FormField from '@/app/_shared/FormField';
import { ROUTES } from '@/constants/routes';
import { useForgotPassword } from '@/services/auth/auth.queries';

// import { useValidTokenRequest } from '@/services/auth/auth.queries';

import { emailSchema } from '../_constants';
import { useTimerCountDown } from '../_hooks/useTimerCountDown';
import { ResetPasswordByEmailFormValues } from '../_types';
import '../localStyles.css';
import FormLayout from './FormLayout';

const INITIAL_VALUES: ResetPasswordByEmailFormValues = {
    email: '',
};

const ResetPasswordByEmailForm: React.FC = () => {
    const router = useRouter();
    const { updateEmail } = useAuthStoreSessionPersist();
    const { mutateAsync: forgotPassword } = useForgotPassword();
    // const { refetch: validTokenRequest } = useValidTokenRequest();
    // const { isRunning: isCountDownRunning, secondsLeft, timerFormatted, isStoppedRef, start } = useTimerCountDown(INIT_FORGOT_PASSWORD_SECONDS);
    const { isRunning: isCountDownRunning, secondsLeft, timerFormatted, isStoppedRef, start } = useTimerCountDown(5); // for testing purpose

    const handleSubmit = async (values: ResetPasswordByEmailFormValues) => {
        try {
            await forgotPassword({ email: values.email });

            updateEmail?.(values.email ?? '');

            start();
        } catch {
            notify({ message: 'Failed to send password reset email. Please try again later.', type: 'error' });
        }
    };

    const checkTokenHandler = useCallback(async () => {
        // const token = await validTokenRequest();
        // console.log('Token validity checked', token);
        await new Promise((resolve) => setTimeout(resolve, 2000));
    }, []);

    useEffect(() => {
        // TODO:(but first we have to check if the email was sent, mock this)
        if (isCountDownRunning === false && isStoppedRef.current) {
            checkTokenHandler();
            isStoppedRef.current = false;
            console.log('Email sent, timer done');

            // TODO: Redirect to forgot password page when the timer is done due to email simulation,
            // (usually the user should be redirected after clicking the link from email on forgot-password)
            router.push(ROUTES.RESET_PASSWORD.FORGOT_PASSWORD);
        }
    }, [checkTokenHandler, isCountDownRunning, secondsLeft, isStoppedRef, router]);

    return (
        <FormLayout>
            <Formik<ResetPasswordByEmailFormValues>
                initialValues={INITIAL_VALUES}
                validationSchema={emailSchema}
                onSubmit={handleSubmit}
            >
                {({ isSubmitting, dirty }) => (
                    <Form className="gap-l flex w-full flex-col items-start self-stretch py-8" noValidate>
                        <div className="mb-xs flex flex-row items-center self-stretch">
                            <span className="textsize-body-l leading-s font-heading font-semibold">
                                Get a link to reset your password
                            </span>
                        </div>

                        {/* Email */}
                        <FormField
                            name={'email'}
                            label={'Confirm your work email'}
                            inputProps={{
                                placeholder: 'e.g email@company.com',
                                type: 'email',
                                helperText:
                                    'Enter your work email and we will send you an email to reset your password',
                            }}
                        />
                        {/* Buttons */}
                        <div className="gap-s flex flex-col self-stretch">
                            <Button
                                type="submit"
                                variant="filled"
                                color="secondary"
                                textColor="white"
                                className="w-full font-semibold text-white"
                                disabled={isSubmitting || !dirty || isCountDownRunning}
                            >
                                {isCountDownRunning ? `Try again in ${timerFormatted}` : 'Send password reset email'}
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </FormLayout>
    );
};

ResetPasswordByEmailForm.displayName = 'ResetPasswordByEmailForm';

export default ResetPasswordByEmailForm;

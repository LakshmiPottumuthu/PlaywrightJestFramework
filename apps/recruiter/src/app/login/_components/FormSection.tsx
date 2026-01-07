'use client';

import React from 'react';

import { Button } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { useAuthStoreLocal } from '@/_store/auth/authStore';
import Loading from '@/app/loading';
import { RESUME_LIBRARY_URL } from '@/constants/envConstants';

import { useLoginHandlers } from '../_hooks/useLoginHandlers';
import CreateAccountPageForm from './CreateAccountPageForm';
import LoginForm from './LoginForm';
import ResetPasswordByEmailForm from './ResetPasswordByEmailForm';

export default function LoginFormSection() {
    const { loginStep, updateLoginStep } = useAuthStoreLocal();

    const { isPending } = useLoginHandlers();

    // TODO: comment out this after forgot password flow is done
    // useEffect(() => {
    //     if (loginStep !== 'createAccount') {
    //         useAuthStoreSessionPersist.persist.clearStorage();
    //     }
    // }, [loginStep]);

    // load page when login is submitted
    if (isPending) return <Loading />;

    return (
        <div className="lg:p-l pt-3-xl pb-l relative flex h-full w-full flex-col justify-center">
            {loginStep !== 'initLogin' && (
                <Button
                    type="button"
                    variant="text"
                    color="primary"
                    iconSize="lg"
                    size="md"
                    icon="chevron_backward"
                    className="gap-xs flex items-center self-start max-lg:absolute max-lg:top-2 max-lg:left-2"
                    onClick={() => {
                        if (loginStep === 'forgotPassword') {
                            updateLoginStep('login');
                        } else {
                            updateLoginStep('initLogin');
                        }
                    }}
                >
                    Back
                </Button>
            )}
            <div className="relative flex h-full w-full flex-col justify-center">
                {(loginStep === 'initLogin' || loginStep === 'login') && <LoginForm />}
                {loginStep === 'createAccount' && <CreateAccountPageForm />}
                {loginStep === 'forgotPassword' && <ResetPasswordByEmailForm />}
            </div>
            {loginStep !== 'forgotPassword' && (
                <div className={cn('order-1 flex w-full items-center justify-center gap-1')}>
                    <a
                        href={
                            loginStep === 'createAccount'
                                ? `${RESUME_LIBRARY_URL}/register`
                                : `${RESUME_LIBRARY_URL}/login`
                        }
                    >
                        <Button
                            icon="exit_to_app"
                            variant="text"
                            color="primary"
                            iconSize="md"

                            // textSize={isMobileOrTablet ? 'body-s' : 'body-m'}
                        >{`I'm a candidate, take me to the jobs site!`}</Button>
                    </a>
                </div>
            )}
        </div>
    );
}

'use client';

import React from 'react';

import { redirect } from 'next/navigation';

import { cn } from '@/_lib/utils';
import { useAuthStoreSessionPersist } from '@/_store/auth/authStore';
import { ROUTES } from '@/constants/routes';

import RegisterImagePage from './_components/RegisterImagePage';
import RegisterPage2Steps from './_components/RegisterPage2Steps';

export const mainClasses = 'flex flex-row h-screen w-screen overflow-auto';

export const leftSideClasses = 'flex-1 flex flex-col justify-center items-center p-m';

export const rightSideClasses = cn(
    'max-xl:hidden',
    'xl:flex xl:flex-1 xl:flex-col xl:justify-center xl:items-center xl:px-xl xl:py-xxl bg-accents-blueberry-50'
);

export default function Register() {
    const { userCredentials } = useAuthStoreSessionPersist();
    const { email, password } = userCredentials ?? {};

    if (!email || !password) {
        redirect(ROUTES.LOGIN);
    }

    return (
        <div className={'font-sans'}>
            <main className={mainClasses}>
                <div className={leftSideClasses}>
                    <RegisterPage2Steps />
                </div>
                <div className={rightSideClasses}>
                    <RegisterImagePage />
                </div>
            </main>
        </div>
    );
}

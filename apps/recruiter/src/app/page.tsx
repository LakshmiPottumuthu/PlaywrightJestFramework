'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';

import { ROUTES } from '@/constants/routes';

export default function Home() {
    const { status } = useSession();

    if (status === 'unauthenticated') {
        redirect(ROUTES.LOGIN);
    }

    if (status === 'authenticated') {
        redirect(ROUTES.JOBS.ROOT);
    }

    if (status === 'loading') {
        // Optional: show a skeleton/loader here
        return null;
    }

    // This should never be reached since authenticated users are redirected to dashboard
    // and unauthenticated users are redirected to login
    return null;
}

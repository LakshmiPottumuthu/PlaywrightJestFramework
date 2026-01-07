'use client';

import { useEffect } from 'react';

import { useSession } from 'next-auth/react';

import { usePostHog } from '@/_lib/posthog';

export function PostHogIdentify() {
    const { data: session } = useSession();
    const { posthog, isLoaded } = usePostHog();

    useEffect(() => {
        if (!isLoaded) return;

        if (session?.user) {
            // Identify the user with PostHog
            posthog.identify(session.user.id || session.user.email, {
                email: session.user.email,
                emailVerified: session.user.emailVerified,
                // Add any other user properties you want to track
            });
        } else {
            // Reset user identification when logged out
            posthog.reset();
        }
    }, [session, posthog, isLoaded]);

    return null;
}

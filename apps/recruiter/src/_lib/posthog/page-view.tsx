'use client';

import { Suspense, useEffect } from 'react';

import { usePathname, useSearchParams } from 'next/navigation';

import { usePostHog } from '@/_lib/posthog';

function PostHogPageViewInner() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { posthog, isLoaded } = usePostHog();

    useEffect(() => {
        if (!isLoaded) return;

        // Track pageviews
        posthog.capture('$pageview', {
            $current_url: window.location.href,
        });
    }, [pathname, searchParams, posthog, isLoaded]);

    return null;
}

export function PostHogPageView() {
    return (
        <Suspense fallback={null}>
            <PostHogPageViewInner />
        </Suspense>
    );
}

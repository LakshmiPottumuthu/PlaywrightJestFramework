'use client';

import * as React from 'react';

import { SessionProvider } from 'next-auth/react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { PostHogIdentify, PostHogPageView, PostHogProvider } from '@/_lib/posthog/client-only';

function getStatus(e: unknown): number | undefined {
    if (typeof e === 'object' && e !== null && 'status' in e) {
        const s = (e as Record<string, unknown>).status;
        if (typeof s === 'number') return s;
    }

    // eslint-disable-next-line no-undefined
    return undefined;
}

function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60_000, // 1 min
                gcTime: 5 * 60_000, // 5 min
                retry: (failureCount: number, error: unknown) => {
                    const status = getStatus(error);
                    // Don’t retry on 4xx; retry up to 2x on network / 5xx
                    if (status && status >= 400 && status < 500) return false;

                    return failureCount < 2;
                },
                refetchOnWindowFocus: false,
            },
            mutations: {
                retry: false,
            },
        },
    });
}

// Singleton per module (survives HMR better than inline `new QueryClient()`)
const queryClient = makeQueryClient();

type ProvidersProps = React.PropsWithChildren;

export default function Providers({ children }: ProvidersProps) {
    React.useEffect(() => {
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        if (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_API_MOCK === 'true') {
            import('@/mocks/browser')
                .then(({ worker }) =>
                    worker.start({
                        // Configure MSW to ignore PostHog requests
                        onUnhandledRequest(request) {
                            // Allow PostHog requests to pass through
                            if (
                                request.url.includes('/ingest') ||
                                request.url.includes('posthog.com') ||
                                request.url.includes('i.posthog.com')
                            ) {
                                return;
                            }
                            // For other unhandled requests, just bypass silently

                            return 'bypass';
                        },
                    })
                )
                // eslint-disable-next-line no-empty-function
                .catch(() => {});
        }
    }, []);

    return (
        <SessionProvider>
            <PostHogProvider>
                <QueryClientProvider client={queryClient}>
                    <PostHogPageView />
                    <PostHogIdentify />
                    {children}
                </QueryClientProvider>
            </PostHogProvider>
        </SessionProvider>
    );
}

import posthog from 'posthog-js';

let posthogInitialized = false;

export function initializePostHog() {
    if (typeof window === 'undefined' || posthogInitialized) {
        return;
    }

    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const isDevelopment = process.env.NODE_ENV === 'development';

    if (!posthogKey) {
        console.warn('PostHog: NEXT_PUBLIC_POSTHOG_KEY is not set');

        return;
    }

    try {
        posthog.init(posthogKey, {
            api_host: '/ingest',
            ui_host: 'https://eu.posthog.com',
            person_profiles: 'identified_only',
            capture_pageview: false,
            capture_pageleave: true,
            debug: isDevelopment,
            loaded: () => {
                if (isDevelopment) {
                    console.log('PostHog loaded successfully');
                }
            },
            cross_subdomain_cookie: true,
            persistence: 'localStorage+cookie',
            session_recording: {
                maskAllInputs: true,
                maskInputOptions: {
                    password: true,
                },
            },
            advanced_disable_flags: false,
            advanced_disable_feature_flags: false,
            advanced_disable_toolbar_metrics: true,
            opt_out_useragent_filter: false,
            respect_dnt: true,
        });

        if (isDevelopment) {
            console.log('PostHog initialization completed');
        }
    } catch (error) {
        console.error('PostHog initialization failed:', error);
    }

    posthogInitialized = true;
}

export { posthog };

'use client';

import { useCallback } from 'react';

import { usePostHog } from './provider';

interface TrackEventOptions {
    properties?: Record<string, unknown>;
    timestamp?: Date;
}

interface IdentifyUserOptions {
    properties?: Record<string, unknown>;
    setOnce?: Record<string, unknown>;
}

export function useAnalytics() {
    const { posthog, isLoaded } = usePostHog();

    const track = useCallback(
        (eventName: string, options: TrackEventOptions = {}) => {
            if (!isLoaded) {
                console.warn('PostHog not loaded yet, event will be queued');
            }

            const { properties = {}, timestamp } = options;

            posthog.capture(eventName, {
                ...properties,
                ...(timestamp && { timestamp: timestamp.toISOString() }),
            });
        },
        [posthog, isLoaded]
    );

    const identify = useCallback(
        (userId: string, options: IdentifyUserOptions = {}) => {
            if (!isLoaded) {
                console.warn('PostHog not loaded yet, identification will be queued');
            }

            const { properties = {}, setOnce = {} } = options;

            posthog.identify(userId, properties);

            if (Object.keys(setOnce).length > 0) {
                posthog.setPersonPropertiesForFlags(setOnce);
            }
        },
        [posthog, isLoaded]
    );

    const setUserProperties = useCallback(
        (properties: Record<string, unknown>) => {
            if (!isLoaded) {
                console.warn('PostHog not loaded yet, properties will be queued');
            }

            posthog.setPersonProperties(properties);
        },
        [posthog, isLoaded]
    );

    const incrementProperty = useCallback(
        (property: string, value: number = 1) => {
            if (!isLoaded) {
                console.warn('PostHog not loaded yet, increment will be queued');
            }

            // PostHog doesn't have increment, so we track it as an event
            posthog.capture('property_incremented', {
                property_name: property,
                increment_value: value,
            });
        },
        [posthog, isLoaded]
    );

    const reset = useCallback(() => {
        if (!isLoaded) {
            console.warn('PostHog not loaded yet, reset will be queued');
        }

        posthog.reset();
    }, [posthog, isLoaded]);

    const alias = useCallback(
        // eslint-disable-next-line no-shadow
        (alias: string) => {
            if (!isLoaded) {
                console.warn('PostHog not loaded yet, alias will be queued');
            }

            posthog.alias(alias);
        },
        [posthog, isLoaded]
    );

    // Common tracking functions for typical web app events
    const trackPageView = useCallback(
        (pageName?: string) => {
            track('$pageview', {
                properties: {
                    ...(pageName && { page_name: pageName }),
                    url: window.location.href,
                    path: window.location.pathname,
                },
            });
        },
        [track]
    );

    const trackButtonClick = useCallback(
        (buttonName: string, context?: Record<string, unknown>) => {
            track('button_clicked', {
                properties: {
                    button_name: buttonName,
                    ...context,
                },
            });
        },
        [track]
    );

    const trackFormSubmit = useCallback(
        (formName: string, success: boolean, context?: Record<string, unknown>) => {
            track('form_submitted', {
                properties: {
                    form_name: formName,
                    success,
                    ...context,
                },
            });
        },
        [track]
    );

    const trackFeatureUsed = useCallback(
        (featureName: string, context?: Record<string, unknown>) => {
            track('feature_used', {
                properties: {
                    feature_name: featureName,
                    ...context,
                },
            });
        },
        [track]
    );

    return {
        // Core functions
        track,
        identify,
        setUserProperties,
        incrementProperty,
        reset,
        alias,

        // Common tracking functions
        trackPageView,
        trackButtonClick,
        trackFormSubmit,
        trackFeatureUsed,

        // State
        isLoaded,
        posthog,
    };
}

'use server';

import { getServerPostHog } from '@/_lib/posthog/server-only';

export async function trackServerSideEvent(eventName: string, properties?: Record<string, unknown>) {
    const posthog = getServerPostHog();

    if (!posthog) {
        console.warn('PostHog not available server-side');

        return { success: false, error: 'PostHog not configured' };
    }

    try {
        posthog.capture({
            distinctId: 'server-action',
            event: eventName,
            properties: {
                ...properties,
                source: 'server-action',
                timestamp: new Date().toISOString(),
            },
        });

        await posthog.flush();

        return { success: true };
    } catch (error) {
        console.error('Failed to track server-side event:', error);

        return { success: false, error: 'Failed to track event' };
    }
}

export async function getServerSideFeatureFlag(flagKey: string, userId?: string) {
    try {
        const { featureFlags } = await import('@/_lib/posthog/server-only');
        const flagValue = await featureFlags.getFeatureFlag(flagKey, userId);

        return { success: true, flagValue };
    } catch (error) {
        console.error('Failed to get server-side feature flag:', error);

        return { success: false, error: 'Failed to get feature flag' };
    }
}

'use client';

import { useEffect } from 'react';

import { usePostHog } from './provider';

interface FeatureFlagHydratorProps {
    children: React.ReactNode;
}

export function FeatureFlagHydrator({ children }: FeatureFlagHydratorProps) {
    const { posthog } = usePostHog();

    useEffect(() => {
        // Check if we have feature flags in the document head (set by server)
        const flagsElement = document.querySelector('meta[name="feature-flags"]');
        if (flagsElement) {
            try {
                const flags = JSON.parse(flagsElement.getAttribute('content') || '{}');

                // Set the flags in PostHog to prevent flickering
                Object.entries(flags).forEach(([key, value]) => {
                    posthog.setPersonProperties({
                        [`$feature_flag_${key}`]: value,
                    });
                });
            } catch (error) {
                console.error('Failed to parse feature flags from meta tag:', error);
            }
        }
    }, [posthog]);

    // Render immediately for better UX - PostHog will handle flag evaluation
    return <>{children}</>;
}

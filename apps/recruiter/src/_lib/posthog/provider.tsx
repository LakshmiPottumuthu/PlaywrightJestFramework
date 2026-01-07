'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

import { initializePostHog, posthog } from './client';

interface PostHogContextType {
    posthog: typeof posthog;
    isLoaded: boolean;
}

const PostHogContext = createContext<PostHogContextType | null>(null);

interface PostHogProviderProps {
    children: React.ReactNode;
    // Pre-computed feature flags from server-side
    initialFlags?: Record<string, boolean | string | number>;
}

export function PostHogProvider({ children, initialFlags }: PostHogProviderProps) {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Initialize PostHog on client side
        initializePostHog();

        // Set initial flags if provided (from server-side evaluation)
        if (initialFlags && Object.keys(initialFlags).length > 0) {
            posthog.setPersonProperties({
                $feature_flag_overrides: initialFlags,
            });
        }

        setIsLoaded(true);
    }, [initialFlags]);

    return <PostHogContext.Provider value={{ posthog, isLoaded }}>{children}</PostHogContext.Provider>;
}

export function usePostHog(): PostHogContextType {
    const context = useContext(PostHogContext);
    if (!context) {
        throw new Error('usePostHog must be used within a PostHogProvider');
    }

    return context;
}

// Convenience hooks for feature flags
export function useFeatureFlag(flagKey: string): boolean | string | number | undefined {
    // eslint-disable-next-line no-shadow
    const { posthog, isLoaded } = usePostHog();
    // eslint-disable-next-line no-undefined
    const [flag, setFlag] = useState<boolean | string | number | undefined>(undefined);

    useEffect(() => {
        if (!isLoaded) return;

        const currentFlag = posthog.getFeatureFlag(flagKey);
        setFlag(currentFlag);

        // Listen for feature flag changes
        const handleFlagChange = () => {
            const updatedFlag = posthog.getFeatureFlag(flagKey);
            setFlag(updatedFlag);
        };

        posthog.onFeatureFlags(handleFlagChange);

        return () => {
            // PostHog doesn't have a direct way to remove listeners, so we'll rely on component unmounting
        };
    }, [flagKey, posthog, isLoaded]);

    return flag;
}

export function useIsFeatureEnabled(flagKey: string): boolean {
    const flag = useFeatureFlag(flagKey);

    return Boolean(flag);
}

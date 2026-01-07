// Client-side only exports
// DO NOT import server-side modules here to avoid bundling issues

export { posthog, initializePostHog } from './client';
export { PostHogProvider, usePostHog, useFeatureFlag, useIsFeatureEnabled } from './provider';
export { FeatureFlagHydrator } from './hydrator';
export { PostHogPageView } from './page-view';
export { PostHogIdentify } from './identify';
export { useAnalytics } from './analytics';

// Types only (no runtime code)
export type { FeatureFlags, FeatureFlagVariants } from './feature-flags';

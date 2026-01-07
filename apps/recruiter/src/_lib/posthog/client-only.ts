// Simple client-side only PostHog setup
// This avoids server/client bundling issues

export { posthog, initializePostHog } from './client';
export { PostHogProvider, usePostHog, useFeatureFlag, useIsFeatureEnabled } from './provider';
export { PostHogPageView } from './page-view';
export { PostHogIdentify } from './identify';
export { useAnalytics } from './analytics';

// Types only
export type { FeatureFlags, FeatureFlagVariants } from './feature-flags';

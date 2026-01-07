// Server-side only exports
// Only import this file server-side to avoid bundling issues

export { getServerPostHog, shutdownPostHog } from './server';
export { featureFlags, PostHogFeatureFlags } from './feature-flags';
export { FeatureFlagInjector } from './injector';

// Types
export type { FeatureFlags, FeatureFlagVariants } from './feature-flags';

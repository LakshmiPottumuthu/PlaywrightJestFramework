# PostHog Setup Documentation

## Overview

This project uses PostHog for analytics and feature flags with a robust setup that prevents flickering and supports server-side evaluation.

## Key Features

- ✅ **Environment Variable Configuration**: All PostHog settings are configurable via environment variables
- ✅ **Server-Side Feature Flag Evaluation**: Feature flags are evaluated in middleware to prevent flickering
- ✅ **Client-Side Feature Flag Hooks**: React hooks for easy feature flag usage
- ✅ **Automatic User Identification**: Users are automatically identified when authenticated
- ✅ **Page View Tracking**: Automatic page view tracking with Next.js router integration
- ✅ **Caching**: Feature flag results are cached to improve performance
- ✅ **Error Handling**: Graceful fallbacks when PostHog is unavailable

## Environment Variables

Add these to your `.env.local` file:

```bash
# Required
NEXT_PUBLIC_POSTHOG_KEY=your-project-key
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com

# Required for server-side feature flag evaluation
POSTHOG_PERSONAL_API_KEY=your-personal-api-key
```

### Getting Your Keys

1. **Project Key**: Found in PostHog Project Settings → Project API Key
2. **Personal API Key**: Found in PostHog Personal Settings → Personal API Keys
    - Create one with scopes: `feature_flag:read`, `project:read`

## Architecture

### Server-Side Components

- **Middleware (`middleware.ts`)**: Evaluates feature flags server-side and adds them to response headers
- **Feature Flag Service (`_lib/posthog/feature-flags.ts`)**: Server-side feature flag evaluation with caching
- **Server PostHog Client (`_lib/posthog/server.ts`)**: PostHog Node.js client for server-side operations

### Client-Side Components

- **PostHog Provider (`_lib/posthog/provider.tsx`)**: React context provider for PostHog
- **Feature Flag Hydrator (`_lib/posthog/hydrator.tsx`)**: Prevents flickering by hydrating server-evaluated flags
- **PostHog Hooks**: `useFeatureFlag`, `useIsFeatureEnabled` for React components

## Usage Examples

### Using Feature Flags in React Components

```tsx
import { useFeatureFlag, useIsFeatureEnabled } from '@/_lib/posthog';

function MyComponent() {
    // Get feature flag value
    const flagValue = useFeatureFlag('my-feature-flag');

    // Check if feature is enabled (boolean)
    const isEnabled = useIsFeatureEnabled('my-feature-flag');

    if (isEnabled) {
        return <NewFeature />;
    }

    return <OldFeature />;
}
```

### Using Feature Flags Server-Side

```tsx
import { featureFlags } from '@/_lib/posthog';

export default async function ServerComponent() {
    const isEnabled = await featureFlags.isFeatureEnabled('my-feature-flag');

    if (isEnabled) {
        return <NewServerFeature />;
    }

    return <OldServerFeature />;
}
```

### Tracking Custom Events

```tsx
import { usePostHog } from '@/_lib/posthog';

function MyComponent() {
    const { posthog } = usePostHog();

    const handleClick = () => {
        posthog.capture('button_clicked', {
            button_name: 'signup',
            location: 'header',
        });
    };

    return <button onClick={handleClick}>Sign Up</button>;
}
```

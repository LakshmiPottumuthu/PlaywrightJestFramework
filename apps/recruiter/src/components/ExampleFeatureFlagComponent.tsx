'use client';

import { useFeatureFlag, useIsFeatureEnabled } from '@/_lib/posthog/client-only';

export default function ExampleFeatureFlagComponent() {
    // Example of using a boolean feature flag
    const isNewDashboardEnabled = useIsFeatureEnabled('new-dashboard-layout');

    // Example of using a feature flag with variants/values
    const buttonColor = useFeatureFlag('button-color-variant');

    return (
        <div className="rounded-lg border p-4">
            <h3 className="mb-4 text-lg font-semibold">PostHog Feature Flag Demo</h3>

            {/* Example 1: Boolean feature flag */}
            <div className="mb-4">
                <h4 className="font-medium">Dashboard Layout:</h4>
                {isNewDashboardEnabled ? (
                    <p className="text-green-600">✓ New dashboard layout is enabled</p>
                ) : (
                    <p className="text-gray-600">○ Using classic dashboard layout</p>
                )}
            </div>

            {/* Example 2: Variant feature flag */}
            <div className="mb-4">
                <h4 className="font-medium">Button Variant:</h4>
                <button
                    className={`rounded px-4 py-2 ${
                        buttonColor === 'red'
                            ? 'bg-red-500 text-white'
                            : buttonColor === 'green'
                              ? 'bg-green-500 text-white'
                              : 'bg-blue-500 text-white'
                    }`}
                >
                    Button (Color: {buttonColor || 'default'})
                </button>
            </div>

            <div className="text-sm text-gray-500">
                <p>Feature flags are evaluated server-side in middleware to prevent flickering.</p>
                <p>Try creating these flags in your PostHog dashboard to see them in action!</p>
            </div>
        </div>
    );
}

'use client';

import { usePostHog } from '@/_lib/posthog/client-only';

export default function PostHogTestEvents() {
    const { posthog, isLoaded } = usePostHog();

    const sendTestEvent = () => {
        if (!isLoaded) return;

        posthog.capture('test_event', {
            component: 'PostHogTestEvents',
            timestamp: new Date().toISOString(),
            test_property: 'Hello PostHog!',
        });

        alert('Test event sent to PostHog!');
    };

    const identifyTestUser = () => {
        if (!isLoaded) return;

        posthog.identify('test-user-123', {
            email: 'test@example.com',
            role: 'tester',
            signup_date: new Date().toISOString(),
        });

        alert('Test user identified in PostHog!');
    };

    return (
        <div className="rounded-lg border p-4">
            <h3 className="mb-4 text-lg font-semibold">PostHog Event Testing</h3>

            <div className="space-y-3">
                <button
                    onClick={sendTestEvent}
                    className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                    disabled={!isLoaded}
                >
                    {isLoaded ? 'Send Test Event' : 'Loading PostHog...'}
                </button>

                <button
                    onClick={identifyTestUser}
                    className="ml-2 rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
                    disabled={!isLoaded}
                >
                    {isLoaded ? 'Identify Test User' : 'Loading PostHog...'}
                </button>
            </div>

            <div className="mt-4 text-sm text-gray-600">
                <p>• First button sends a custom event with properties</p>
                <p>• Second button identifies a test user with properties</p>
                <p>• Check your PostHog dashboard to see the events</p>
                <p>
                    • PostHog Status:{' '}
                    <span className={isLoaded ? 'text-green-600' : 'text-red-600'}>
                        {isLoaded ? 'Loaded' : 'Loading...'}
                    </span>
                </p>
            </div>
        </div>
    );
}

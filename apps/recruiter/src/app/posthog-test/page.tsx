import ExampleFeatureFlagComponent from '@/components/ExampleFeatureFlagComponent';
import PostHogTestEvents from '@/components/PostHogTestEvents';

export default function PostHogTestPage() {
    return (
        <div className="container mx-auto max-w-4xl p-8">
            <h1 className="mb-8 text-3xl font-bold">PostHog Integration Test Page</h1>

            <div className="space-y-8">
                {/* Server-side Feature Flags */}
                <div className="rounded-lg bg-gray-50 p-6">
                    <h2 className="mb-4 text-xl font-semibold">PostHog Feature Flags</h2>
                    <div className="space-y-2">
                        <p>
                            <strong>Note:</strong> Feature flags will be evaluated client-side by PostHog
                        </p>
                        <p>
                            <strong>Status:</strong> PostHog will load and evaluate flags after the component mounts
                        </p>
                    </div>
                </div>

                {/* Client-side Feature Flags */}
                <div className="rounded-lg bg-blue-50 p-6">
                    <h2 className="mb-4 text-xl font-semibold">Client-Side Feature Flags</h2>
                    <ExampleFeatureFlagComponent />
                </div>

                {/* Event Testing */}
                <div className="rounded-lg bg-green-50 p-6">
                    <h2 className="mb-4 text-xl font-semibold">Event Testing</h2>
                    <PostHogTestEvents />
                </div>

                {/* Setup Status */}
                <div className="rounded-lg bg-yellow-50 p-6">
                    <h2 className="mb-4 text-xl font-semibold">Setup Status</h2>
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                            <span className="h-2 w-2 rounded-full bg-green-500"></span>
                            <span>
                                PostHog Project Key:
                                {process.env.NEXT_PUBLIC_POSTHOG_KEY ? '✅ Configured' : '❌ Missing'}
                            </span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="h-2 w-2 rounded-full bg-green-500"></span>
                            <span>PostHog Host: {process.env.NEXT_PUBLIC_POSTHOG_HOST || 'Default (EU)'}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span
                                // eslint-disable-next-line turbo/no-undeclared-env-vars
                                className={`h-2 w-2 rounded-full ${process.env.POSTHOG_PERSONAL_API_KEY ? 'bg-green-500' : 'bg-red-500'}`}
                            ></span>
                            <span>
                                Personal API Key: {/* eslint-disable-next-line turbo/no-undeclared-env-vars */}
                                {process.env.POSTHOG_PERSONAL_API_KEY
                                    ? '✅ Configured'
                                    : '❌ Missing (needed for server-side flags)'}
                            </span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="h-2 w-2 rounded-full bg-green-500"></span>
                            <span>Reverse Proxy: ✅ Configured (/ingest)</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="h-2 w-2 rounded-full bg-green-500"></span>
                            <span>Middleware: ✅ Active (feature flag evaluation)</span>
                        </div>
                    </div>
                </div>

                {/* Instructions */}
                <div className="rounded-lg bg-purple-50 p-6">
                    <h2 className="mb-4 text-xl font-semibold">Next Steps</h2>
                    <ol className="list-inside list-decimal space-y-2 text-sm">
                        <li>
                            Go to your PostHog dashboard and create feature flags named:
                            <ul className="mt-1 ml-4 list-inside list-disc space-y-1">
                                <li>
                                    <code>new-dashboard-layout</code> (boolean flag)
                                </li>
                                <li>
                                    <code>button-color-variant</code> (multivariate flag with values: red, green, blue)
                                </li>
                                <li>
                                    <code>server-feature-test</code> (boolean flag)
                                </li>
                            </ul>
                        </li>
                        <li>Set up user targeting and rollout percentages</li>
                        <li>Test the feature flags by toggling them in PostHog</li>
                        <li>Click the event testing buttons and check your PostHog events dashboard</li>
                        <li>Monitor performance and flag evaluation in your PostHog analytics</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}

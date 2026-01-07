import { PostHog } from 'posthog-node';

let serverPostHog: PostHog | null = null;

export function getServerPostHog(): PostHog | null {
    if (typeof window !== 'undefined') {
        throw new Error('getServerPostHog should only be called server-side');
    }

    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

    if (!posthogKey) {
        console.warn('PostHog: NEXT_PUBLIC_POSTHOG_KEY is not set');

        return null;
    }

    if (!serverPostHog) {
        serverPostHog = new PostHog(posthogKey, {
            host: posthogHost || 'https://eu.i.posthog.com',
            flushAt: 1,
            flushInterval: 0,
            // Enable feature flags for server-side evaluation
            // eslint-disable-next-line turbo/no-undeclared-env-vars
            personalApiKey: process.env.POSTHOG_PERSONAL_API_KEY,
        });
    }

    return serverPostHog;
}

export async function shutdownPostHog() {
    if (serverPostHog) {
        await serverPostHog.shutdown();
        serverPostHog = null;
    }
}

export { serverPostHog };

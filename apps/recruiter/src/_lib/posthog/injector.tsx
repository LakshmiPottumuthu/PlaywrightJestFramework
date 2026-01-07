import { auth } from '@/app/api/auth/[...nextauth]/auth';

import { featureFlags } from './feature-flags';

interface FeatureFlagInjectorProps {
    children: React.ReactNode;
}

export async function FeatureFlagInjector({ children }: FeatureFlagInjectorProps) {
    let serverFlags = {};

    try {
        const session = await auth();

        // Evaluate flags server-side
        const userId = session?.user?.id;
        serverFlags = await featureFlags.getFeatureFlags(userId);
    } catch (error) {
        console.error('Failed to get feature flags in server component:', error);
    }

    return (
        <>
            <meta name="feature-flags" content={JSON.stringify(serverFlags)} />
            {children}
        </>
    );
}

import { getServerPostHog } from './server';

export interface FeatureFlags {
    [key: string]: boolean | string | number;
}

export interface FeatureFlagVariants {
    [key: string]: string | boolean | number;
}

export class PostHogFeatureFlags {
    private static instance: PostHogFeatureFlags | null = null;
    private cachedFlags: Map<string, FeatureFlags> = new Map();
    private cacheExpiry: Map<string, number> = new Map();
    private readonly CACHE_TTL = 5 * 60 * 1000; // 5 minutes

    static getInstance(): PostHogFeatureFlags {
        if (!PostHogFeatureFlags.instance) {
            PostHogFeatureFlags.instance = new PostHogFeatureFlags();
        }

        return PostHogFeatureFlags.instance;
    }

    private getCacheKey(userId?: string, distinctId?: string, groups?: Record<string, string>): string {
        const parts = [userId || 'anonymous', distinctId || 'anonymous'];
        if (groups) {
            parts.push(JSON.stringify(groups));
        }

        return parts.join('|');
    }

    private isCacheValid(cacheKey: string): boolean {
        const expiry = this.cacheExpiry.get(cacheKey);

        return expiry ? Date.now() < expiry : false;
    }

    async getFeatureFlags(
        userId?: string,
        distinctId?: string,
        groups?: Record<string, string>
    ): Promise<FeatureFlags> {
        const cacheKey = this.getCacheKey(userId, distinctId, groups);

        // Return cached flags if still valid
        if (this.isCacheValid(cacheKey)) {
            const cached = this.cachedFlags.get(cacheKey);
            if (cached) {
                return cached;
            }
        }

        const posthog = getServerPostHog();
        if (!posthog) {
            return {};
        }

        try {
            const flags = await posthog.getAllFlags(distinctId || userId || 'anonymous', {
                groups: groups || {},
            });

            // Cache the result
            this.cachedFlags.set(cacheKey, flags);
            this.cacheExpiry.set(cacheKey, Date.now() + this.CACHE_TTL);

            return flags;
        } catch (error) {
            console.error('Failed to fetch feature flags:', error);

            return {};
        }
    }

    async getFeatureFlag(
        flagKey: string,
        userId?: string,
        distinctId?: string,
        groups?: Record<string, string>
    ): Promise<boolean | string | number | undefined> {
        const flags = await this.getFeatureFlags(userId, distinctId, groups);

        return flags[flagKey];
    }

    async isFeatureEnabled(
        flagKey: string,
        userId?: string,
        distinctId?: string,
        groups?: Record<string, string>
    ): Promise<boolean> {
        const flag = await this.getFeatureFlag(flagKey, userId, distinctId, groups);

        return Boolean(flag);
    }

    async getFeatureFlagVariant(
        flagKey: string,
        userId?: string,
        distinctId?: string
    ): Promise<string | boolean | number | undefined> {
        const posthog = getServerPostHog();
        if (!posthog) {
            // eslint-disable-next-line no-undefined
            return undefined;
        }

        try {
            const variant = await posthog.getFeatureFlagPayload(flagKey, distinctId || userId || 'anonymous');

            // Handle different return types from PostHog
            // eslint-disable-next-line no-undefined
            if (variant === null || variant === undefined) {
                // eslint-disable-next-line no-undefined
                return undefined;
            }

            if (typeof variant === 'boolean' || typeof variant === 'string' || typeof variant === 'number') {
                return variant;
            }

            // If it's an object, stringify it
            return JSON.stringify(variant);
        } catch (error) {
            console.error(`Failed to fetch feature flag variant for ${flagKey}:`, error);

            // eslint-disable-next-line no-undefined
            return undefined;
        }
    }

    // Clear cache for a specific user/context
    clearCache(userId?: string, distinctId?: string, groups?: Record<string, string>): void {
        const cacheKey = this.getCacheKey(userId, distinctId, groups);
        this.cachedFlags.delete(cacheKey);
        this.cacheExpiry.delete(cacheKey);
    }

    // Clear all cache
    clearAllCache(): void {
        this.cachedFlags.clear();
        this.cacheExpiry.clear();
    }
}

export const featureFlags = PostHogFeatureFlags.getInstance();

export const ROUTES = {
    // Root routes
    ROOT: '/',
    LOGIN: '/login',
    REGISTER: '/register',

    // Dashboard routes
    DASHBOARD: '/dashboard',

    // Settings routes
    SETTINGS: {
        ROOT: '/settings',
        COMPANY_PROFILE: '/settings/company-profile',
        RESET_PASSWORD: '/settings/reset-password',
    },

    // Jobs routes
    JOBS: {
        ROOT: '/jobs',
        POST: '/jobs/post',
        ID: (id: string | number) => `/jobs/${id}`,
    },

    CAMPAIGNS: {
        ROOT: '/campaigns',
        CREATE: '/campaigns/create',
        ID: (id: string | number) => `/campaigns/${id}`,
    },

    FEEDS: {
        ADD: '/feeds/add',
        CONFIGURE: (id: string | number) => `/feeds/configure/${id}`,
        REVIEW: (id: string | number) => `/feeds/review/${id}`,
        OUTGOING_ADD: '/feeds/outgoing/add',
    },

    RESET_PASSWORD: {
        FORGOT_PASSWORD: '/forgot-password',
    },

    // mocks for development
    MOCKS: {
        ROOT: '/mocks',
        FEEDS: '/mocks/feeds',
        ID: (id: string | number) => `/mocks/feeds/${id}`,
    },
} as const;

// Public routes are accessible when not authenticated
export const PUBLIC_ROUTES = [
    ROUTES.LOGIN,
    ROUTES.REGISTER,
    ROUTES.MOCKS.ROOT,
    ROUTES.RESET_PASSWORD.FORGOT_PASSWORD,
] as const;

export type PublicRoute = (typeof PUBLIC_ROUTES)[number];

export const REDIRECTS = {
    TO_LOGIN: ROUTES.LOGIN,
    TO_AFTER_LOGIN: ROUTES.JOBS.ROOT,
} as const;

import { CONTACT_EMAIL, CONTACT_PHONE, REDIRECT_SUPPORT_URL } from '@/constants/envConstants';
import { ROUTES } from '@/constants/routes';

import { ExitDialogSettingsPropsT, MenuItemT } from '../_types';

export const menuLinks: MenuItemT[] = [
    {
        label: 'Campaigns',
        icon: { name: 'campaign', color: 'text-icon-primary' },
        route: ROUTES.CAMPAIGNS.ROOT,
        isMobile: true,
    },
    {
        label: 'Jobs',
        icon: { name: 'business_center', color: 'text-icon-primary' },
        route: ROUTES.JOBS.ROOT,
        isMobile: true,
    },
];

export const menuOptions: MenuItemT[] = [
    ...menuLinks,
    {
        label: 'New Job',
        icon: { name: 'add', color: 'text-icon-primary' },
        route: ROUTES.JOBS.POST,
        isMobile: true,
    },
    {
        label: 'Account Management',
        icon: { name: 'settings', color: 'text-icon-primary' },
        id: 'account_settings',
        subMenu: [
            {
                title: 'Account Management',
                label: 'Reset Password',
                icon: { name: 'lock_reset', color: 'text-icon-primary' },
                route: ROUTES.SETTINGS.RESET_PASSWORD,
            },
            {
                label: 'Company Profile',
                icon: { name: 'article_person', color: 'text-icon-primary' },
                route: ROUTES.SETTINGS.COMPANY_PROFILE,
            },
        ],
    },
    {
        label: 'Support',
        icon: { name: 'help', color: 'text-icon-primary' },
        id: 'support',
        subMenu: [
            {
                title: 'Support',
                label: 'Terms & Conditions',
                icon: { name: 'open_in_new', color: 'text-icon-primary' },
                route: `${REDIRECT_SUPPORT_URL}/terms`,
                isBlankTargetOnLink: true,
            },
            {
                label: 'Privacy Policy',
                icon: { name: 'open_in_new', color: 'text-icon-primary' },
                route: `${REDIRECT_SUPPORT_URL}/privacy`,
                isBlankTargetOnLink: true,
            },
            {
                title: 'Contact',
                label: `${CONTACT_EMAIL}`, // take from env
                icon: { name: 'mail', color: 'text-icon-primary' },
                id: 'email_support',
                route: `${CONTACT_EMAIL}`,
            },
            {
                label: `${CONTACT_PHONE}`, // take from env
                icon: { name: 'call', color: 'text-icon-primary' },
                id: 'phone_support',
                route: `${CONTACT_PHONE}`,
            },
        ],
    },
    {
        label: 'Sign out',
        icon: { name: 'login', color: 'text-icon-primary' },
        id: 'sign_out',
    },
];

export const BACK_BUTTON_PATHNAMES: Record<string, string> = {
    [ROUTES.JOBS.POST]: 'Job Post',
    [ROUTES.CAMPAIGNS.CREATE]: 'Campaign Creation',
    [ROUTES.FEEDS.ADD]: 'Feed Setup',
    [ROUTES.FEEDS.CONFIGURE('')]: 'Feed Setup',
    [ROUTES.FEEDS.REVIEW('')]: 'Feed Setup',
    [ROUTES.FEEDS.OUTGOING_ADD]: 'Outgoing Feed Setup',
};

export const SUBNAV_ALLOWED_PATHNAMES: Record<string, string> = {
    [ROUTES.FEEDS.CONFIGURE('')]: 'Feed Setup',
    [ROUTES.FEEDS.REVIEW('')]: 'Feed Setup',
};

export const EXIT_DIALOG_SETTINGS: Record<string, ExitDialogSettingsPropsT> = {
    default: {
        content: ['If you continue, you will lose any progress made.', 'Are you sure?'],
        cancelLabel: 'Stay',
        cancelFlex: true,
        confirmLabel: 'Leave and Discard Progress',
        confirmIcon: 'delete',
        confirmFlex: false,
    },
    'Feed Setup': {
        content: 'All progress will be lost. Are you sure?',
        cancelLabel: 'Cancel',
        cancelFlex: true,
        confirmLabel: 'Yes, Leave',
        confirmIcon: 'exit_to_app',
        confirmFlex: true,
    },
    'Outgoing Feed Setup': {
        content: 'All progress will be lost. Are you sure?',
        cancelLabel: 'Cancel',
        cancelFlex: true,
        confirmLabel: 'Yes, Leave',
        confirmIcon: 'exit_to_app',
        confirmFlex: true,
    },
    feedConfigureBack: {
        title: 'Leave Feed Configuration?',
        content: 'All mapping progress will be lost. Are you sure?',
        cancelLabel: 'Cancel',
        cancelFlex: true,
        confirmLabel: 'Yes, Start Again',
        confirmIcon: 'exit_to_app',
        confirmFlex: true,
    },
};

import { IconProps, InputCountProps, ListBoxOption, OptionButtonProps, OptionItem } from '@cv-library/ui';

import { CreateCampaignProps } from '../_components/createCampaignForm/CreateCampaignForm';

export const FEED_OPTIONS = {
    ENTIRE_FEED: 'entire_feed',
    CUSTOMISE_SELECTION: 'customise_selection',
} as const;

export const PRICE_MODEL_VARIANTS = {
    CPA: 'cpa',
    CPC: 'cpc',
} as const;

export const jobReferenceOptions: OptionButtonProps[] = [
    {
        value: 'exclude',
        title: 'Exclude Jobs',
        description: 'Selecting this option will remove jobs (specified below) from the feed.',
    },
    {
        value: 'include',
        title: 'Include Jobs',
        description: 'Selecting this option will add jobs (specified below) to the feed.',
    },
];

export const contractTypeOptions: OptionItem[] = [
    {
        label: 'Permanent',
        value: 'permanent',
        icon: 'business_center',
    },
    {
        label: 'Contract',
        value: 'contract',
        icon: 'handshake',
    },
    {
        label: 'Temporary',
        value: 'temporary',
        icon: 'avg_pace',
    },
    {
        label: 'Part-time',
        value: 'partTime',
        icon: 'swap_horiz',
    },
];

export const FLOW_MAP: Record<CreateCampaignProps['flow'], { iconName: IconProps['name']; label: string }> = {
    feed: {
        iconName: 'database',
        label: 'Feed',
    },
    manual: {
        iconName: 'highlight_mouse_cursor',
        label: 'Manual',
    },
} as const;

export const MIN_COST_VALUE = 0;
export const MAX_COST_VALUE = 0;
export const EXACT_COST_VALUE = 0;

export const MIN_NUMBER_CONST = 0;
export const MAX_NUMBER_CONST = 999999.99;

export const DEFAULT_CONFIG_INPUT: Partial<InputCountProps> = {
    step: 1,
    min: MIN_NUMBER_CONST,
    max: MAX_NUMBER_CONST,
    currency: 'USD',
};

export const LOCATION_COUNTRIES: ListBoxOption[] = [
    { label: 'United States', value: 'us' },
    { label: 'Romania', value: 'ro' },
    { label: 'Canada', value: 'ca' },
    { label: 'Mexico', value: 'mx' },
    { label: 'United Kingdom', value: 'uk' },
    { label: 'Germany', value: 'de' },
    { label: 'France', value: 'fr' },
    { label: 'Japan', value: 'jp' },
    { label: 'Brazil', value: 'br' },
    { label: 'Australia', value: 'au' },
    { label: 'India', value: 'in' },
];

export const JOB_TITLE_KEYWORDS: ListBoxOption[] = [
    { label: 'Software Engineer', value: 'software_engineer' },
    { label: 'QA Engineer', value: 'qa_engineer' },
    { label: 'Product Manager', value: 'product_manager' },
    { label: 'Data Scientist', value: 'data_scientist' },
];

export const PRICE_MODEL_CONFIG = {
    cpa: {
        min: 0.5,
        step: 5,
        default: 5,
    },
    cpc: {
        min: 0.05,
        step: 0.25,
        default: 0.5,
    },
} as const;

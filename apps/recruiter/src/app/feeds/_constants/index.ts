export const FEED_FORMAT = {
    STANDARD: 'standard',
    CUSTOM: 'custom',
};

export const FEED_SETUP_STEPS = [
    {
        label: 'Provide URL',
    },
    {
        label: 'Configure Feed',
    },
    {
        label: 'Review',
    },
];

export const FEED_SETUP_STEPS_STANDARD = FEED_SETUP_STEPS.filter((step) => step.label !== 'Configure Feed');

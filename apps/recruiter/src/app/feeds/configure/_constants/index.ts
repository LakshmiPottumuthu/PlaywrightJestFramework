import { FeedFieldProps, FeedSetupStepProps } from '../[id]/_types';

export const FEED_SETUP_STEPS: FeedSetupStepProps[] = [
    { label: 'Provide URL', path: '/feeds/add' },
    { label: 'Configure Feed', path: '/feeds/configure' },
    { label: 'Review', path: '/feeds/review' },
];

export const LOCATION_REQUIRE_ANY = ['location', 'city', 'state', 'postcode', 'country'];

export const FEED_FIELDS: FeedFieldProps[] = [
    {
        name: 'job_ref',
        label: 'External Reference/ID*',
        description: 'This is your unique reference/ID for the job',
        required: true,
        icon: 'tag',
    },
    {
        name: 'job_title',
        label: 'Job Title*',
        description: 'This is the job title of the job',
        required: true,
        icon: 'person',
    },
    {
        name: 'description',
        label: 'Job Description*',
        description: 'This is the advert job description',
        required: true,
        icon: 'article',
    },
    {
        name: 'location',
        label: 'Location*',
        description: 'This is the location of the job, at least one of the location fields must be provided.',
        required: false,
        icon: 'location_on',
    },
    { name: 'city', label: 'City', description: null, required: false, child: true },
    {
        name: 'state',
        label: 'State',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'postcode',
        label: 'Zip',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'country',
        label: 'Country',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'contract',
        label: 'Job Type',
        description: 'This is the job type, such as permanent, temporary or contract',
        required: false,
        icon: 'business_center',
    },
    {
        name: 'salary',
        label: 'Salary',
        description:
            'This is a text field for describing the salary range, if there are separated salary details they can be entered below.',
        required: false,
        icon: 'attach_money',
    },
    {
        name: 'salary_currency',
        label: 'Salary Currency',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'salary_period',
        label: 'Salary Period',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'salary_min',
        label: 'Minimum Salary',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'salary_max',
        label: 'Maximum Salary',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'salary_displayed',
        label: 'Salary Displayed',
        description: null,
        required: false,
        child: true,
    },
    {
        name: 'apply_url',
        label: 'Apply URL*',
        description: 'This is the apply URL for the job',
        required: true,
        icon: 'open_in_new',
    },
    {
        name: 'direct_apply',
        label: 'Direct Apply URL',
        description:
            'This is the Direct Apply URL for the job, when using Direct Apply we will send the candidate payload to this URL',
        required: false,
        icon: 'open_in_new',
    },
    {
        name: 'direct_apply_id',
        label: 'Direct Apply ID',
        description:
            'This is the Direct Apply ID for the job and this will be included in the candidate payload when using Direct Apply',
        required: false,
        icon: 'open_in_new',
    },
];

export const FEED_FIELDS_MAPPINGS: Record<string, string[]> = {
    job_ref: ['JobName', 'referencenumber', 'job_reference', 'uuid', 'job-ad-id', 'requisitionid'],
    job_title: ['PositionTitle', 'title'],
    description: ['Description', 'description', 'body', 'full-description'],
    location: ['location', 'streetaddress'],
    state: ['State', 'state'],
    city: ['City', 'city'],
    postcode: ['Zip', 'zip', 'postalcode'],
    country: ['Country', 'country'],
    contract: ['jobtype', 'job_type', 'type', 'job-type'],
    salary: ['Salary', 'salary'],
    salary_currency: ['pay_currency'],
    salary_period: ['pay_interval'],
    salary_min: ['pay_min'],
    salary_max: ['pay_max'],
    salary_displayed: ['salary', 'compensation'],
    apply_url: ['ApplyURL', 'url', 'postUrl', 'PostUrl', 'tracking_url', 'apply-url', 'detail-url'],
    direct_apply: ['easyapply', 'direct_apply_url'],
    direct_apply_id: ['direct_apply_jobid'],
    posted: ['CreatedAt', 'date', 'posted_at', 'modifieddate', 'posted-date'],
};

export const UNMAPPED_FIELDS: Record<string, string[]> = {
    company: ['CompanyName', 'company'],
    category: ['category', 'job-category'],
    cpc: ['cpc'],
    cpa: ['cpa'],
    email: ['email', 'posterEmail'],
    coordinates: ['latitude', 'longitude', 'geo_topo'],
    soc_codes: ['topicSocCodeMajor', 'topicSocCodeMinor', 'topicSocCodeDetailed', 'topicSocCodeBroad'],
    misc: [
        'Requirement',
        'ats_no',
        'campaign_code',
        'campaign_id',
        'custom_01',
        'advertiser',
        'workplace',
        'experience',
        'hiring-manager',
        'sponsoring',
        'cvresumelibrary-questionnaire-data',
        'direct_apply_questions_url',
        'mobile_friendly_apply',
        'html_jobs',
        'job_group_id',
        'job-location',
    ],
};

export const FEED_FIELDS_LOCATION = ['city', 'state', 'postcode', 'country'];

export const FEED_FIELDS_SALARY = ['salary_currency', 'salary_period', 'salary_min', 'salary_max', 'salary_displayed'];

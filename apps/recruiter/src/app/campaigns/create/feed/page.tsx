import { CAMPAIGN_TYPE } from '@/services/_types/campaigns';

import CreateCampaignForm from '../_components/createCampaignForm/CreateCampaignForm';

const FORM_STEPS = [
    {
        label: 'Campaign Details',
    },
    {
        label: 'Configuration',
    },
    {
        label: 'Budget & Pricing',
    },
];

export default function FeedCampaignPage() {
    return <CreateCampaignForm flow={CAMPAIGN_TYPE.FEED} formSteps={FORM_STEPS} />;
}

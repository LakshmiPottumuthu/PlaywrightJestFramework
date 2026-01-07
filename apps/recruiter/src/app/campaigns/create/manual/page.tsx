import { CAMPAIGN_TYPE } from '@/services/_types/campaigns';

import CreateCampaignForm from '../_components/createCampaignForm/CreateCampaignForm';

const FORM_STEPS = [
    {
        label: 'Campaign Details',
    },
    {
        label: 'Add Jobs',
    },
    {
        label: 'Budget & Pricing',
    },
];

export default function ManualCampaignPage() {
    return <CreateCampaignForm flow={CAMPAIGN_TYPE.MANUAL} formSteps={FORM_STEPS} />;
}

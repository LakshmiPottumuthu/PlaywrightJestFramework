import Divider from '@cv-library/ui/components/Divider';

import { CampaignsData } from '@/services/_types/campaigns';

import WelcomeMessage from '../_shared/WelcomeMessage';
import CampaignsActions from './_components/CampaignsActions';
import CampaignsHeroCards from './_components/CampaignsHeroCards';
import CampaignsList from './_components/campaigns/CampaignsList';

export default function MyCampaigns({ campaignsData }: { campaignsData: CampaignsData }) {
    return (
        <>
            <div className="gap-m flex flex-col-reverse justify-between md:flex-row md:items-center">
                <WelcomeMessage />
                <span className="textsize-body-l text-body-subtle">Welcome back!</span>
            </div>
            <Divider className="my-l" />
            <CampaignsActions />
            <CampaignsHeroCards campaignsData={campaignsData} />
            <CampaignsList campaignsData={campaignsData} />
        </>
    );
}

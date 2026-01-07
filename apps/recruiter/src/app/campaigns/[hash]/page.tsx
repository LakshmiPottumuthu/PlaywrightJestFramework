import DashboardLayout from '@/app/_shared/DashboardLayout';
import { CampaignState } from '@/services/_types/campaigns';

import { campaignsData } from '../mockData';
import { CampaignClientWrapper } from './_components/CampaignClientWrapper';
import CampaignJobsTable from './_components/CampaignJobsTable';
import CampaignLaunched from './_components/CampaignLaunched';
import CampaignBreadcrumbs from './_components/CampaignsBreadcrumb';
import { HeroCards } from './_components/HeroCards';
import ActionsHeader from './_components/actionsHeader/ActionsHeader';
import { MOCK_CAMPAIGN_JOBS } from './mockedJobs';

interface JobPageProps {
    params: Promise<{
        hash: string;
    }>;
}

export default async function CampaignPage({ params }: JobPageProps) {
    const { hash } = await params;

    // TODO: Remove mock data after BE integration
    const campaignJobsData = MOCK_CAMPAIGN_JOBS.filter((job) => job.campaign_hash === hash);
    const campaignData = campaignsData.campaigns.find((campaign) => campaign.hash === hash);

    // TODO: Replace with proper not found page
    if (!campaignData) return 'Not found';

    return (
        <DashboardLayout>
            <CampaignClientWrapper
                name={campaignData?.name}
                totalBudget={campaignData?.budget?.target ?? 0}
                dailyCap={campaignData?.budget?.daily_cap ?? 0}
                duration={campaignData?.duration}
                hash={hash}
            >
                <div className="gap-m flex flex-col">
                    <div className="flex items-center justify-between">
                        <CampaignBreadcrumbs
                            segmentLabels={{
                                [campaignData?.hash]: campaignData?.name,
                            }}
                        />
                        <CampaignLaunched date={campaignData?.duration?.start} />
                    </div>

                    <ActionsHeader
                        campaignName={campaignData?.name}
                        campaignState={campaignData?.state as CampaignState}
                    />
                    <HeroCards campaignData={campaignData} />
                    <CampaignJobsTable
                        campaignJobsData={campaignJobsData}
                        campaign_budget_type={campaignData?.budget.type}
                    />
                </div>
            </CampaignClientWrapper>
        </DashboardLayout>
    );
}

'use client';

import { HeroCardSimple } from '@cv-library/ui';

import { CampaignsData } from '@/services/_types/campaigns';

interface CampaignsHeroCardsProps {
    campaignsData?: CampaignsData;
}

export default function CampaignsHeroCards({ campaignsData }: CampaignsHeroCardsProps) {
    if (campaignsData?.total === 0) return null;

    return (
        <div className="mb-l xxl:max-w-[90%] grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 xl:w-[88rem]">
            <HeroCardSimple
                iconTitle="campaign"
                info={`${campaignsData?.total} total`}
                stat={`${campaignsData?.active}`}
                title="Active Campaigns"
            />
            <HeroCardSimple
                color="polenta"
                iconTitle="person_add"
                info="across all campaigns"
                stat={campaignsData?.applications}
                title="Total Applications"
            />
            <HeroCardSimple
                color="rhubarb"
                iconTitle="attach_money"
                info={`of $${campaignsData?.budget} budget`}
                stat={`$${campaignsData?.spend}`}
                title="Total Spend"
            />
            <HeroCardSimple
                color="blueberry"
                iconTitle="ads_click"
                info="across all campaigns"
                stat={`${campaignsData?.conversion}`}
                title="Conversions (MTD)"
            />
        </div>
    );
}

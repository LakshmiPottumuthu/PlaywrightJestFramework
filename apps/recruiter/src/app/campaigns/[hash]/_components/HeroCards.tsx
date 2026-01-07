'use client';

import React from 'react';

import { HeroCardRich, StatusColor } from '@cv-library/ui';

import {
    CAMPAIGN_BUDGET,
    CAMPAIGN_PACING,
    CampaignBudgetType,
    CampaignItem,
    CampaignPacing,
} from '@/services/_types/campaigns';

import { heroCardNumberValue } from '../../utils';

interface HeroCardsProps {
    campaignData: CampaignItem;
}
export const chipStatus: Record<CampaignPacing, StatusColor> = {
    [CAMPAIGN_PACING.BALANCED]: 'success',
    [CAMPAIGN_PACING.FAST]: 'error',
    [CAMPAIGN_PACING.SLOW]: 'warning',
};

export const pacingModelMap: Record<Extract<CampaignBudgetType, 'cpc' | 'cpa'>, string> = {
    [CAMPAIGN_BUDGET.CPC]: 'Cost per Click',
    [CAMPAIGN_BUDGET.CPA]: 'Cost per Application',
};

// TODO: Replace dummy data with real data, so for now just showing static values
export const HeroCards: React.FC<HeroCardsProps> = ({ campaignData }) => {
    const { budget, duration, jobs, avgCost, pacing_strategy, boost } = campaignData;

    return (
        <div className="gap-l flex flex-row flex-wrap items-stretch justify-start">
            <HeroCardRich
                title="Budget Spent"
                className="max-h-[320px] w-[320px]"
                mainInfo={{
                    totalBudget: budget.target,
                    budgetSpent: budget.value,
                }}
                secondaryInfo={[
                    {
                        title: 'Pacing',
                        variant: 'chip',
                        chipStatus: chipStatus[pacing_strategy] ?? 'neutral',
                    },
                    {
                        title: 'Daily Cap',
                        ...heroCardNumberValue(budget.daily_cap),
                    },
                ]}
                color="blueberry"
            />
            <HeroCardRich
                title="Performance"
                className="max-h-[320px] w-[320px]"
                color="rhubarb"
                mainInfo={{
                    title: `${boost.performance} Apps`,
                    icon: 'person_add',
                }}
                secondaryInfo={[
                    {
                        title: 'Pacing Model',
                        variant: 'text',
                        value: pacingModelMap[budget.type as Extract<CampaignBudgetType, 'cpc' | 'cpa'>] || 'N/A',
                    },
                    {
                        title: `Avg ${budget.type.toUpperCase()}`,
                        ...heroCardNumberValue(avgCost),
                    },
                ]}
            />
            <HeroCardRich
                title="Jobs"
                className="max-h-[320px] max-w-[320px]"
                mainInfo={{
                    title: 'Maxhire ATS', // based on feed, update when BE integration
                    icon: 'database',
                    subLabel: `${duration.end}`,
                }}
                secondaryInfo={[
                    {
                        title: 'Active Jobs',
                        variant: 'text',
                        value: `${jobs.filter((job) => job.status === 'Active').length}`,
                    },
                    {
                        title: 'Feed Config',
                        variant: 'button',
                        value: 6,
                        onClick: () => {
                            console.log('Feed Config Clicked');
                        },
                    },
                ]}
                color="polenta"
            />
        </div>
    );
};

HeroCards.displayName = 'HeroCards';

'use client';

import React from 'react';

import { useRouter } from 'next/navigation';

import { Icon } from '@cv-library/ui';

import { CampaignStateChip } from '@/app/_shared/CampaignStateChip';
import { CampaignState } from '@/services/_types/campaigns';

import ActionsGroup from './ActionsGroup';

interface ActionsHeaderProps {
    campaignName: string;
    campaignState: CampaignState;
}

const ActionsHeader = ({ campaignName, campaignState }: ActionsHeaderProps) => {
    const router = useRouter();

    return (
        <div className="flex justify-between">
            <div className="gap-m flex items-center">
                <button type="button" className="flex cursor-pointer items-center" onClick={() => router.back()}>
                    <Icon className="" name="arrow_back" size="xxl" />
                </button>
                <h4 className="textsize-display-s font-display-primary font-primary">{campaignName}</h4>
                <Icon name="campaign" size="xxl" />
                <CampaignStateChip status={campaignState} size="sm" />
            </div>

            <ActionsGroup state={campaignState} />
        </div>
    );
};

export default ActionsHeader;

'use client';

import { useEffect } from 'react';

import { CampaignDuration, useCampaignsStoreLocal } from '@/_store/campaigns/campaignsStore';

interface CampaignClientWrapperProps {
    name: string;
    totalBudget: number;
    dailyCap: number;
    duration: CampaignDuration;
    children: React.ReactNode;
    hash: string;
}

export function CampaignClientWrapper({
    name,
    totalBudget,
    dailyCap,
    duration,
    children,
    hash,
}: CampaignClientWrapperProps) {
    const { updateCampaignDetails, updateTotalBudget, updateDailyCap } = useCampaignsStoreLocal();

    useEffect(() => {
        updateCampaignDetails({ name, hash, duration });
        updateTotalBudget(totalBudget);
        updateDailyCap(dailyCap);
    }, [name, totalBudget, dailyCap, duration, hash, updateCampaignDetails, updateTotalBudget, updateDailyCap]);

    return <>{children}</>;
}

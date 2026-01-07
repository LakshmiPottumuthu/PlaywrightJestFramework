'use client';

import { create } from 'zustand';

export interface CampaignDuration {
    start?: string;
    end?: string;
}
interface CampaignsStateLocal {
    name: string;
    totalBudget: number;
    dailyCap: number;
    hash: string;
    duration: CampaignDuration;
}

interface CampaignsActionsLocal {
    updateCampaignDetails: (value: object) => void;
    updateTotalBudget: (newTotalBudget: number) => void;
    updateDailyCap: (newDailyCap: number) => void;
}

type CampaignsStoreLocalType = CampaignsStateLocal & CampaignsActionsLocal;

// Local State Store
export const useCampaignsStoreLocal = create<CampaignsStoreLocalType>()((set) => ({
    name: '',
    totalBudget: 0,
    dailyCap: 0,
    hash: '',
    duration: {},
    updateCampaignDetails: (value) => set(value),
    updateTotalBudget: (newTotalBudget) =>
        set({
            totalBudget: newTotalBudget,
        }),
    updateDailyCap: (newDailyCap) =>
        set({
            dailyCap: newDailyCap,
        }),
}));

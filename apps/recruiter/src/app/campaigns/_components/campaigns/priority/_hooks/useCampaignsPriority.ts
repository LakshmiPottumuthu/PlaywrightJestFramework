import { useMemo, useRef, useState } from 'react';

import { CampaignItem } from '@/services/_types/campaigns';

type PriorityState = Record<string, number>;

const getInitialState = (campaigns: CampaignItem[]) =>
    Object.fromEntries(campaigns?.map((c) => [c.hash, c.priority]) ?? []);

const getDiffPriority = (updated: PriorityState, initial: PriorityState) =>
    Object.entries(updated)?.filter(([hash, priority]) => initial[hash] !== priority);

export const useCampaignsPriority = (campaigns: CampaignItem[], close: VoidFunction) => {
    const initialState = useRef(getInitialState(campaigns)).current;
    const [priorityState, setPriorityState] = useState(initialState);

    const orderedCampaigns = useMemo(
        () => [...campaigns]?.sort((a, b) => priorityState[a.hash] - priorityState[b.hash]),
        [campaigns, priorityState]
    );

    const diffPriority = useMemo(() => getDiffPriority(priorityState, initialState), [initialState, priorityState]);

    const handleUpdateState = (current: CampaignItem, updated: CampaignItem) => {
        setPriorityState((prev) => ({
            ...prev,
            [current.hash]: prev[updated.hash],
            [updated.hash]: prev[current.hash],
        }));
    };

    const handleUp = (index: number) => {
        if (index === 0) return;

        const current = orderedCampaigns[index];
        const above = orderedCampaigns[index - 1];

        handleUpdateState(current, above);
    };

    const handleDown = (index: number) => {
        if (index === orderedCampaigns?.length - 1) return;

        const current = orderedCampaigns[index];
        const below = orderedCampaigns[index + 1];

        handleUpdateState(current, below);
    };

    const handleCancel = () => {
        setPriorityState(initialState);
        close();
    };

    const handleConfirm = () => {
        if (!diffPriority?.length) return;

        const payload = diffPriority.map(([hash, priority]) => ({ hash, priority }));

        // TODO: Connect to the API (to be implemented)
        console.log(payload);
    };

    return {
        disabled: !diffPriority?.length,
        orderedCampaigns,
        methods: {
            handleCancel,
            handleConfirm,
            handleDown,
            handleUp,
        },
    };
};

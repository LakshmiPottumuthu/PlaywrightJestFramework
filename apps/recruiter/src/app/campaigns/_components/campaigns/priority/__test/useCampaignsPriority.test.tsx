import { act, renderHook } from '@testing-library/react';

import { campaignsData } from '@/app/campaigns/mockData';

import { useCampaignsPriority } from '../_hooks/useCampaignsPriority';

const mockClose = jest.fn();

describe('useCampaignsPriority', () => {
    it('should initialize orderedCampaigns based on priority', () => {
        const { result } = renderHook(() => useCampaignsPriority(campaignsData.campaigns, mockClose));

        expect(result.current.orderedCampaigns.map((c) => c.hash)).toEqual([
            campaignsData.campaigns[0].hash,
            campaignsData.campaigns[1].hash,
            campaignsData.campaigns[2].hash,
            campaignsData.campaigns[3].hash,
        ]);
    });

    it('should move a campaign up', () => {
        const { result } = renderHook(() => useCampaignsPriority(campaignsData.campaigns, mockClose));

        act(() => {
            result.current.methods.handleUp(1);
        });

        expect(result.current.orderedCampaigns.map((c) => c.hash)).toEqual([
            campaignsData.campaigns[1].hash,
            campaignsData.campaigns[0].hash,
            campaignsData.campaigns[2].hash,
            campaignsData.campaigns[3].hash,
        ]);
    });

    it('should move a campaign down', () => {
        const { result } = renderHook(() => useCampaignsPriority(campaignsData.campaigns, mockClose));

        act(() => {
            result.current.methods.handleDown(2);
        });

        expect(result.current.orderedCampaigns.map((c) => c.hash)).toEqual([
            campaignsData.campaigns[0].hash,
            campaignsData.campaigns[1].hash,
            campaignsData.campaigns[3].hash,
            campaignsData.campaigns[2].hash,
        ]);
    });

    it('should does nothing when moving the first item up', () => {
        const { result } = renderHook(() => useCampaignsPriority(campaignsData.campaigns, mockClose));

        act(() => {
            result.current.methods.handleUp(0);
        });

        expect(result.current.orderedCampaigns.map((c) => c.hash)).toEqual([
            campaignsData.campaigns[0].hash,
            campaignsData.campaigns[1].hash,
            campaignsData.campaigns[2].hash,
            campaignsData.campaigns[3].hash,
        ]);
    });

    it('should does nothing when moving the last item down', () => {
        const { result } = renderHook(() => useCampaignsPriority(campaignsData.campaigns, mockClose));

        act(() => {
            result.current.methods.handleDown(campaignsData.campaigns.length - 1);
        });

        expect(result.current.orderedCampaigns.map((c) => c.hash)).toEqual([
            campaignsData.campaigns[0].hash,
            campaignsData.campaigns[1].hash,
            campaignsData.campaigns[2].hash,
            campaignsData.campaigns[3].hash,
        ]);
    });

    it('should reset state and call close on cancel', () => {
        const { result } = renderHook(() => useCampaignsPriority(campaignsData.campaigns, mockClose));

        act(() => {
            result.current.methods.handleDown(0);
        });

        expect(result.current.orderedCampaigns.map((c) => c.hash)).toEqual([
            campaignsData.campaigns[1].hash,
            campaignsData.campaigns[0].hash,
            campaignsData.campaigns[2].hash,
            campaignsData.campaigns[3].hash,
        ]);

        act(() => {
            result.current.methods.handleCancel();
        });

        expect(result.current.orderedCampaigns.map((c) => c.hash)).toEqual([
            campaignsData.campaigns[0].hash,
            campaignsData.campaigns[1].hash,
            campaignsData.campaigns[2].hash,
            campaignsData.campaigns[3].hash,
        ]);
        expect(mockClose).toHaveBeenCalledTimes(1);
    });

    // TODO: Add handleConfirm tests when integration with the API is ready
});

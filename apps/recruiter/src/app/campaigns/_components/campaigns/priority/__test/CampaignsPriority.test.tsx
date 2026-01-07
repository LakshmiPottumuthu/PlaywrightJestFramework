import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';

import { campaignsData } from '@/app/campaigns/mockData';

import CampaignsPriority from '../CampaignsPriority';

jest.mock('@/hooks/useDialog', () => ({
    useDialog: () => ({
        isOpen: true,
        open: jest.fn(),
        close: jest.fn(),
    }),
}));

const handleCancel = jest.fn();
const handleConfirm = jest.fn();
const handleUp = jest.fn();
const handleDown = jest.fn();

jest.mock('../_hooks/useCampaignsPriority', () => ({
    useCampaignsPriority: () => ({
        orderedCampaigns: campaignsData.campaigns,
        methods: {
            handleCancel,
            handleConfirm,
            handleUp,
            handleDown,
        },
    }),
}));

describe('CampaignsPriority', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should render priority button', () => {
        render(<CampaignsPriority campaigns={campaignsData.campaigns} />);
        expect(screen.getByText(/^priority$/i)).toBeVisible();
    });

    it('should render dialog title and description', () => {
        render(<CampaignsPriority campaigns={campaignsData.campaigns} />);

        expect(screen.getByText('Feed Campaigns Priority')).toBeVisible();
        expect(screen.getByText(/jobs can only exist in a single campaign/i)).toBeVisible();
        expect(screen.getByText(/Move your feed campaigns to your preferred order of priority/i)).toBeVisible();
    });

    it('should render campaign list items', () => {
        render(<CampaignsPriority campaigns={campaignsData.campaigns} />);

        expect(screen.getByText(campaignsData.campaigns[0].name)).toBeVisible();
        expect(screen.getByText(campaignsData.campaigns[2].name)).toBeVisible();
    });

    it('should call handleUp and handleDown with correct index', () => {
        render(<CampaignsPriority campaigns={campaignsData.campaigns} />);

        const upButtons = screen.getAllByRole('button', { name: /up/i });
        const downButtons = screen.getAllByRole('button', { name: /down/i });

        fireEvent.click(upButtons[1]);
        fireEvent.click(downButtons[0]);

        expect(handleUp).toHaveBeenCalledWith(1);
        expect(handleDown).toHaveBeenCalledWith(0);
    });

    it('should call handleCancel when Cancel is clicked', () => {
        render(<CampaignsPriority campaigns={campaignsData.campaigns} />);

        fireEvent.click(screen.getByRole('button', { name: /cancel/i }));

        expect(handleCancel).toHaveBeenCalledTimes(1);
    });

    it('should call handleConfirm when Confirm is clicked', () => {
        render(<CampaignsPriority campaigns={campaignsData.campaigns} />);

        fireEvent.click(screen.getByRole('button', { name: /confirm priority order/i }));

        expect(handleConfirm).toHaveBeenCalledTimes(1);
    });

    it('should have no accessibility violations', async () => {
        const { container } = render(<CampaignsPriority campaigns={campaignsData.campaigns} />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });
});

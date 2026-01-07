import { Chip, ChipColor, ChipSize } from '@cv-library/ui';

import { CAMPAIGN_STATE, CampaignState } from '@/services/_types/campaigns';
import { toTitleCase } from '@/utils';

const STATUS_COLORS: Record<CampaignState, ChipColor<'flat'>> = {
    [CAMPAIGN_STATE.ACTIVE]: 'success',
    [CAMPAIGN_STATE.CLOSED]: 'danger',
    [CAMPAIGN_STATE.DRAFT]: 'info',
    [CAMPAIGN_STATE.INACTIVE]: 'danger',
    [CAMPAIGN_STATE.PAUSED]: 'warning',
};

interface CampaignStateChipProps {
    status: CampaignState;
    isExpired?: boolean;
    className?: string;
    size?: ChipSize;
}

export const CampaignStateChip = ({
    status,
    isExpired = false,
    className = '',
    size = 'md',
}: CampaignStateChipProps) => {
    const color = isExpired ? 'neutral' : STATUS_COLORS[status];
    const label = isExpired ? 'Expired' : toTitleCase(status);

    return (
        <Chip color={color} className={`inline-flex ${className}`} size={size}>
            {label}
        </Chip>
    );
};

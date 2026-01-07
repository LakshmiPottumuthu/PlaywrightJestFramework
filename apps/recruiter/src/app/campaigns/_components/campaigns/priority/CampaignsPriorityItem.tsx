import { Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

import CampaignsPriorityArrow from './CampaignPriorityArrow';

interface CampaignsPriorityItemProps {
    disabledDown?: boolean;
    disabledUp?: boolean;
    jobsCount?: number;
    name: string;
    onDown?: VoidFunction;
    onUp?: VoidFunction;
}

export default function CampaignsPriorityItem({
    disabledDown,
    disabledUp,
    jobsCount,
    name,
    onDown,
    onUp,
}: CampaignsPriorityItemProps) {
    return (
        <div className="bg-surface-primary py-m px-l flex flex-1 items-center justify-between rounded-l">
            <div className="gap-xxs flex flex-col">
                <h4 className={cn('textsize-body-m font-semibold')}>{name}</h4>
                <div className="gap-xxs flex items-center">
                    <Icon name="business_center" className="text-body-subtle" />
                    <span className="textsize-body-s text-body-subtle">{jobsCount || 0} Jobs</span>
                </div>
            </div>
            <div className="gap-xs flex">
                <CampaignsPriorityArrow onClick={onUp} disabled={disabledUp} variant="up" />
                <CampaignsPriorityArrow onClick={onDown} disabled={disabledDown} variant="down" />
            </div>
        </div>
    );
}

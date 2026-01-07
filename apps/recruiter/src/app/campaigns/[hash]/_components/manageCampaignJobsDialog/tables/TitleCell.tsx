import { Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { CampaignJob } from '@/services/_types/campaigns';
import { formatJobLocation } from '@/utils/jobUtils';

interface JobTitleProps {
    title: string;
    location: CampaignJob['location'];
    className?: string;
}

export const JobTitle = ({ title, location, className }: JobTitleProps) => (
    <div className={cn('gap-xxs flex max-w-full min-w-0 flex-col', className)}>
        <span
            className={cn(
                'textsize-body-m font-semibold',
                'text-body-default hover:text-link cursor-pointer hover:underline',
                'block truncate'
            )}
            title={title}
        >
            {title}
        </span>

        <div className="gap-xxs flex min-w-0 items-center">
            <Icon name={'location_on'} className="text-body-subtle shrink-0" />
            <span className="textsize-body-s text-body-subtle block truncate">
                {formatJobLocation(location.name ?? location.city, location.state)}
            </span>
        </div>
    </div>
);

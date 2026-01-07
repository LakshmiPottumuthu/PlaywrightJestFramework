'use client';

import { formatDate } from '@cv-library/ui';

interface CampaignLaunchedProps {
    date: Date | string;
}

const CampaignLaunched = ({ date }: CampaignLaunchedProps) => (
    <div className="textsize-body-s text-body-subtle">Launched {formatDate(date)}</div>
);

export default CampaignLaunched;

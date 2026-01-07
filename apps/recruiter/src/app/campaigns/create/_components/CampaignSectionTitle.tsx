'use client';

import React from 'react';

interface CampaignSectionTitleProps {
    description?: string;
    title: string;
}

const CampaignSectionTitle: React.FC<CampaignSectionTitleProps> = ({ title, description }) => (
    <div className="gap- gap-xs flex flex-col">
        <span className="textsize-heading-m font-heading-primary leading-m text-heading">{title}</span>
        {description && <p className="textsize-body-s text-body-subtle">{description}</p>}
    </div>
);

CampaignSectionTitle.displayName = 'CampaignSectionTitle';

export default CampaignSectionTitle;

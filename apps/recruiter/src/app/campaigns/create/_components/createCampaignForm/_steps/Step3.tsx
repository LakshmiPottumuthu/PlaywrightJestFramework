'use client';

import React from 'react';

import { Divider } from '@cv-library/ui';

import { CampaignPageTitle, PricingModel } from '../../';
import { CostType } from '../../../types';
import Budget from '../feed/Budget';

interface FeedStep3Props {
    costType?: CostType;
}

const Step3: React.FC<FeedStep3Props> = ({ costType }) => (
    <div className="gap-xl flex flex-col">
        <CampaignPageTitle
            icon="attach_money"
            disableDivider
            title="Budget & Pricing"
            description="Configure your campaign's pricing model, budget allocation, and pacing strategy"
        />
        <Divider className={'py-xs'} />
        <Budget />
        <Divider className={'py-xs'} />
        <PricingModel costType={costType} />
    </div>
);

Step3.displayName = 'Step3';

export default Step3;

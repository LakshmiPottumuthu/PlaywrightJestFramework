'use client';

import React from 'react';

import { Icon } from '@cv-library/ui';

interface OptionPanelContentProps {
    title: string;
    icon: string;
    tooltipText: string;
}

const OptionPanelContent: React.FC<OptionPanelContentProps> = ({ title, icon, tooltipText }) => (
    <div className={'flex w-full flex-row items-center justify-between'}>
        <span className="gap-s text-heading textsize-body-l font-body-secondary leading-l flex flex-row items-center">
            <Icon name={icon} size={'xl'} />
            {title}
        </span>
        <span title={tooltipText}>
            <Icon name="info" size="xl" />
        </span>
    </div>
);

OptionPanelContent.displayName = 'OptionPanelContent';

export default OptionPanelContent;

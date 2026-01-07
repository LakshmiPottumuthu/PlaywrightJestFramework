'use client';

import React from 'react';

import { Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

interface CoverLetterProps {
    coverLetter?: string;
}

const CoverLetter: React.FC<CoverLetterProps> = ({ coverLetter = '' }) => (
    <div className="gap-m flex w-full flex-col">
        <span className="gap-xs textsize-heading-m font-heading-primary leading-m flex w-full flex-row">
            <Icon name={'docs'} size="xxl" />
            Cover Letter
        </span>
        <div
            className={cn(
                'textsize-body-m leading-body-m p-m border-primary text-body font-body-primary leading-m flex flex-col items-start rounded-l border whitespace-pre-wrap',
                `${!coverLetter && 'text-disabled h-30 items-center justify-center'}`
            )}
        >
            <span>{coverLetter ? coverLetter : 'No cover letter provided'}</span>
        </div>
    </div>
);

CoverLetter.displayName = 'CoverLetter';

export default CoverLetter;

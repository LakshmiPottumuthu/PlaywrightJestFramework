'use client';

import { Icon } from '@cv-library/ui/components/Icon';

import { cn } from '@/_lib/utils';

import { FieldStatusProps } from '../_types/';

export const FieldStatus = ({ isChild, matched, previewValue }: FieldStatusProps) => (
    <div
        className={cn(
            'w-[10%] rounded-tr-[0.5rem] max-sm:order-3 max-sm:w-[12%] max-sm:p-3 max-sm:pt-2 max-sm:pl-1 max-sm:text-center sm:p-4 lg:w-[7%]',
            !isChild && 'max-sm:pt-10'
        )}
    >
        {matched && previewValue && <Icon name="wand_stars" color="#306197" size="xl" />}
        {!matched && previewValue && <Icon name="check" color="#508830" size="xl" />}
    </div>
);

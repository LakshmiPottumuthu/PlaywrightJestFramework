'use client';

import { cn } from '@/_lib/utils';

import { FieldPreviewProps } from '../_types';

export const FieldPreview = ({
    isChild,
    isNextFieldChild,
    error,
    errorMsg,
    isMobile,
    previewValue,
}: FieldPreviewProps) => (
    <div
        className={cn(
            'flex-1 max-sm:order-4 max-sm:p-3 sm:max-w-[35%] sm:p-4',
            error && 'text-error',
            !isChild && 'max-sm:rounded-b-m',
            isChild && isNextFieldChild && 'max-sm:hidden',
            isChild && !isNextFieldChild && 'max-sm:rounded-b-m'
        )}
    >
        {isMobile && previewValue && (!isChild || (isChild && !isNextFieldChild)) && (
            <>
                <strong className="text-heading">Sample XML Content</strong>
                <br />
            </>
        )}
        <span className="line-clamp-1 break-normal break-all text-ellipsis">
            {error ? errorMsg || 'This field is required' : previewValue?.slice(0, 100) || ''}
        </span>
    </div>
);

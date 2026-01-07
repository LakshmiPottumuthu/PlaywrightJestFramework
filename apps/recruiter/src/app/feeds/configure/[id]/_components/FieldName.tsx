'use client';

import { Icon, Popover, PopoverContent, PopoverTrigger } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

import { FieldNameProps } from '../_types/';

export const FieldName = ({ isChild, label, description }: FieldNameProps) => (
    <div
        className={cn(
            'rounded-tl-m flex flex-1 items-center justify-between max-sm:order-1 max-sm:w-full max-sm:p-3 sm:max-w-[35%] sm:p-4',
            !isChild && 'rounded-t-m max-sm:rounded-tr-m max-sm:bg-surface-primary',
            isChild && 'max-sm:pb-0 max-sm:pl-12'
        )}
    >
        <strong className={cn('text-body text-[1rem]', isChild && 'flex items-center gap-1 font-normal')}>
            {isChild && <Icon size="xl" name="subdirectory_arrow_right" color="#A6A6A6" className="max-sm:!hidden" />}
            {label}
        </strong>
        {description && (
            <Popover closeOnClickOutside placement="top">
                <PopoverTrigger asChild>
                    <button
                        className={'inline-block cursor-pointer pt-1 leading-none'}
                        onClick={(e) => {
                            e.stopPropagation();
                            e.currentTarget.click();
                        }}
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                e.currentTarget.click();
                            }
                        }}
                        type="button"
                    >
                        <Icon name="info" size="lg" />
                    </button>
                </PopoverTrigger>
                <PopoverContent>
                    <div className="w-64 p-4">
                        <span className="mb-2 text-sm text-gray-700">{description}</span>
                    </div>
                </PopoverContent>
            </Popover>
        )}
    </div>
);

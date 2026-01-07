'use client';

import { Icon, Popover, PopoverContent, PopoverTrigger } from '@cv-library/ui';

export const ConfigureFeedHeader = () => (
    <>
        <h1 className="mb-3 flex items-center gap-3 text-[2rem] font-semibold">
            <Icon size="xxl" name="settings" /> Configure Feed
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
                        <Icon name="info" size="xl" />
                    </button>
                </PopoverTrigger>
                <PopoverContent>
                    <div className="w-64 p-4">
                        <p className="mb-2 text-sm text-gray-700">
                            Mapping links your feed’s field names to Resume-Library’s standard fields (e.g., “job_title”
                            → “Job Title”). This ensures your job data displays correctly.
                        </p>
                    </div>
                </PopoverContent>
            </Popover>
        </h1>
        <p className="text-body mb-12">
            We’ve detected custom field names in your XML feed. Please select equivalent names from the mapping options
            so your jobs appear correctly on our site.
            <br />
            This usually takes just a couple of minutes.
        </p>
    </>
);

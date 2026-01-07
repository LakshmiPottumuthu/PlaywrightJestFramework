'use client';

import { Icon, Popover, PopoverContent, PopoverTrigger } from '@cv-library/ui';

export const ConfigureFormHeader = () => (
    <div className="border-primary bg-surface-primary text-heading w-full flex-[1_0_100%] flex-row items-center border-b leading-6 font-semibold max-sm:hidden sm:flex">
        <div className="w-[35%] flex-1 rounded-tl-[0.5rem] p-4">Standard field</div>
        <div className="flex w-[23%] justify-between p-4">
            <span>XML Field</span>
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
                            The dropdowns are populated with values extracted from your XML file. Please select a value
                            that matches the Resume-Library field descriptions to map between the two items.
                        </p>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
        <div className="w-[35%] flex-1 p-4">Sample XML content</div>
        <div className="w-[13%] rounded-tr-[0.5rem] p-4 text-right lg:w-[7%]">Status</div>
    </div>
);

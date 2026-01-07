'use client';

import { usePathname } from 'next/navigation';

import { SUBNAV_ALLOWED_PATHNAMES } from '@/app/_layout/constants';

export const SubNavBottom = ({ show, children }: { show?: boolean; children?: React.ReactNode }) => {
    const pathName = usePathname();

    const isAllowedPath = Object.keys(SUBNAV_ALLOWED_PATHNAMES).some((route) => pathName.includes(route));

    if (show || isAllowedPath)
        return (
            <div className="border-primary fixed right-0 bottom-0 left-0 z-1 flex w-full items-center justify-center border-t-1 bg-white p-5 shadow-[0_-1px_4px_0_rgba(0,0,0,0.1)]">
                {children}
            </div>
        );

    return null;
};

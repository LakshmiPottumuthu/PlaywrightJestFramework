import { PropsWithChildren } from 'react';

import { cn } from '@/_lib/utils';

interface DashboardLayoutProps extends PropsWithChildren {
    className?: string;
    withBg?: boolean;
}

export default function DashboardLayout({ children, className, withBg = true }: DashboardLayoutProps) {
    return (
        <div
            className={cn('h-full w-full overflow-auto scroll-smooth!', withBg && 'bg-accents-blueberry-50', className)}
        >
            <div className="px-l py-xl">{children}</div>
        </div>
    );
}

import { PropsWithChildren } from 'react';

import { cn } from '@/_lib/utils';

interface SingleColumnsLayoutProps extends PropsWithChildren {
    className?: string;
}

const SingleColumnsLayout = ({ className, children }: SingleColumnsLayoutProps) => (
    <div
        className={cn(
            'px-l relative flex h-full flex-1 flex-col items-center overflow-auto pt-8 pb-8 lg:pt-20',
            className
        )}
    >
        <div className="w-full max-w-232">{children} </div>
    </div>
);

SingleColumnsLayout.displayName = 'SingleColumnsLayout';

export default SingleColumnsLayout;

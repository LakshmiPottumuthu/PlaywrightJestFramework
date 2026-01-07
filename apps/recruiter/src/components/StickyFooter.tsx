import React, { PropsWithChildren } from 'react';

import { cn } from '@/_lib/utils';

interface StickyFooterProps extends PropsWithChildren {
    containerClass?: string;
}

const StickyFooter = ({ containerClass, children }: StickyFooterProps) => (
    <footer className="border-primary bg-surface-page fixed bottom-0 left-0 w-screen border-s">
        <div className={cn('p-l flex items-center justify-between', containerClass)}>{children}</div>
    </footer>
);

export default StickyFooter;

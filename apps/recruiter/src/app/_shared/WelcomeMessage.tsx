'use client';

import { Avatar } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

import { useGetTokenInfo } from '../_layout/hooks/useGetTokenInfo';

export default function WelcomeMessage({ className }: { className?: string }) {
    const { tokenData } = useGetTokenInfo();

    return (
        <div className={cn('gap-m flex items-center', className)}>
            <Avatar name={tokenData?.name} size="sm" />
            <div className="textsize-display-s font-display font-semibold">{`Hey ${tokenData?.name}!`}</div>
        </div>
    );
}

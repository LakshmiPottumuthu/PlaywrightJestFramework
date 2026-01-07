'use client';

import React from 'react';

import { useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';

import { cn } from '@/_lib/utils';
import LoadingIcon from '@/components/LoadingIcon';
import { PUBLIC_ROUTES, PublicRoute } from '@/constants/routes';

import { useGetTokenInfo } from '../hooks/useGetTokenInfo';
import LogoLeftSide from './LogoLeftSide';
import ProfileSide from './ProfileSide';

const variants: Record<string, { className: string; logo: string }> = {
    default: {
        logo: '/images/RL_logo_white.svg',
        className: 'bg-surface-primary-blue',
    },
};

const Header: React.FC = () => {
    const { status, data: session } = useSession();
    const path = usePathname();
    const { tokenData } = useGetTokenInfo();

    if (status === 'unauthenticated') return null;

    if (!session?.user && status !== 'loading') return null;

    if (PUBLIC_ROUTES.includes(path as PublicRoute)) return null;

    const variant = variants[path] || variants.default;

    return (
        <header>
            <div
                className={cn(
                    'bg-surface-primary-blue py-s px-l flex w-full shrink-0 flex-row items-center justify-between self-stretch select-none',
                    variant.className
                )}
            >
                <LogoLeftSide logo={variant.logo} />
                {status === 'loading' && !tokenData?.name ? <LoadingIcon /> : <ProfileSide />}
            </div>
        </header>
    );
};

Header.displayName = 'Header';

export default Header;

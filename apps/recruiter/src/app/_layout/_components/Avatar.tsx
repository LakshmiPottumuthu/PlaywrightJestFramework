'use client';

import { useMemo } from 'react';
import React from 'react';

import { Popover, PopoverContent, PopoverTrigger, Avatar as SysAdvatar } from '@cv-library/ui';

import { useGetTokenInfo } from '../hooks/useGetTokenInfo';
import { useHandleMenuList } from '../hooks/useHandleMenuList';
import UserMenu from './UserMenu';
import './index.css';

interface AvatarProps {
    isClickable: boolean;
}

const Avatar: React.FC<AvatarProps> = ({ isClickable }) => {
    const { isOpen: isMenuListOpen, toggleMenu } = useHandleMenuList();
    const { tokenData } = useGetTokenInfo();

    const shouldOpenMenu = useMemo(() => isClickable && isMenuListOpen, [isClickable, isMenuListOpen]);

    return (
        <div>
            <Popover
                closeOnClickOutside
                onOpenChange={() => {
                    if (isClickable) {
                        toggleMenu();
                    }
                }}
                open={shouldOpenMenu}
            >
                <PopoverTrigger asChild>
                    <span data-testid="user-initials-name">
                        <SysAdvatar name={tokenData?.name} size="sm" isActive={shouldOpenMenu} />
                    </span>
                </PopoverTrigger>
                <PopoverContent className="not-dark border-action-tertiary bg-white">
                    <UserMenu />
                </PopoverContent>
            </Popover>
        </div>
    );
};

export default Avatar;

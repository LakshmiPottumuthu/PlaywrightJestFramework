'use client';

import React from 'react';

import { usePathname } from 'next/navigation';

import { Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { useResizeDevice } from '@/hooks/useResizeDevice';

import { BACK_BUTTON_PATHNAMES } from '../constants';
import { useHandleMenuList } from '../hooks/useHandleMenuList';
import { getBackButton } from '../utils/getBackButton';
import Avatar from './Avatar';
import MenuItemsOffCanvas from './MenuItemsOffCanvas';
import OffCanvas from './OffCanvas';
import ProfileBackButton from './ProfileBackButton';

const ProfileSide: React.FC = () => {
    const pathName = usePathname();
    const { isClickable } = useResizeDevice();

    const { isOpen: isMenuListOpen, ref: menuListRef, toggleMenu, toggleButtonRef } = useHandleMenuList();

    const backButton = getBackButton(pathName);
    const isBackButton = !!backButton;

    return (
        <div className="gap-s flex flex-row items-center">
            {!isBackButton && (
                <>
                    <Avatar isClickable={isClickable} />
                    {!isClickable && (
                        <div
                            ref={toggleButtonRef}
                            onClick={() => {
                                toggleMenu();
                            }}
                            onMouseDown={(e) => e.stopPropagation()}
                            className={cn(`flex! cursor-pointer`)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(ev) => {
                                if (ev.key === 'Enter' || ev.key === ' ') {
                                    ev.preventDefault();
                                    ev.stopPropagation();
                                    toggleMenu();
                                }
                            }}
                        >
                            <Icon name="menu" className="text-white" size="xl" />
                        </div>
                    )}
                    <OffCanvas side="right" isOpen={isMenuListOpen} ref={menuListRef}>
                        {isMenuListOpen && <MenuItemsOffCanvas />}
                    </OffCanvas>
                </>
            )}
            {isBackButton && <ProfileBackButton label={BACK_BUTTON_PATHNAMES[backButton]} />}
        </div>
    );
};

ProfileSide.displayName = 'ProfileSide';

export default ProfileSide;

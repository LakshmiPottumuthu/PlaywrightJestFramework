'use client';

import React, { useCallback, useState } from 'react';

import Link from 'next/link';

import { Divider, Icon, Popover, PopoverContent, PopoverTrigger } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { useLogoutHandler } from '@/app/login/_hooks/useLogoutHandler';
import { EMAIL_SUBJECT } from '@/constants/envConstants';

import { IdMenuT } from '../_types';
import { menuOptions } from '../constants';
import './index.css';

const itemElemClasses = 'flex flex-row items-center text-on-action cursor-pointer hover:bg-surface-list-item-hover';

const MenuItems: React.FC = () => {
    const [subMenuOpen, setSubMenuOpen] = useState<IdMenuT | null>(null);
    const { logoutHandler } = useLogoutHandler();
    // TODO: disable link to be clicked if we are on same page pathname

    const handleClick = useCallback(
        async ({ isSubMenu, id }: { isSubMenu?: boolean; id?: IdMenuT }) => {
            if (isSubMenu) {
                setSubMenuOpen((prev) => (prev === id ? null : (id ?? null)));

                return;
            }

            if (id === 'sign_out') {
                await logoutHandler();
            }
        },
        [logoutHandler]
    );

    return (
        <div className="w-full">
            {menuOptions.map(
                ({ icon, label, id, subMenu, isMobile }, idx) =>
                    !isMobile && (
                        <div key={`${id}-${idx}`}>
                            <Popover closeOnClickOutside open={subMenuOpen === id} placement="left">
                                <PopoverTrigger asChild>
                                    <div
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(ev) => {
                                            if (ev.key === 'Enter' || ev.key === ' ') {
                                                ev.preventDefault();
                                                ev.stopPropagation();
                                                handleClick({ id, isSubMenu: !!subMenu });
                                            }
                                        }}
                                        className={cn(
                                            itemElemClasses,
                                            'gap-l p-xs leading-xxs justify-between rounded-s'
                                        )}
                                        onClick={(ev) => {
                                            ev.stopPropagation();
                                            handleClick({ id, isSubMenu: !!subMenu });
                                        }}
                                    >
                                        <div className="gap-s flex items-center">
                                            <Icon name={icon.name} size="xl" />
                                            <span>{label}</span>
                                        </div>
                                        {subMenu && <Icon name="chevron_right" size="xl" />}
                                    </div>
                                </PopoverTrigger>
                                {subMenu && subMenuOpen === id && (
                                    <PopoverContent
                                        className="bg-surface-page not-dark border-action-tertiary rounded-m p-m w-[300px] -translate-x-3 translate-y-[44%] border"
                                        onClick={(e) => e.stopPropagation()}
                                        onMouseDown={(e) => e.stopPropagation()}
                                    >
                                        <div className="animate-fade-in bg-surface-page leading-s flex flex-col">
                                            {subMenu.map((subItem) => (
                                                <div
                                                    key={`${subItem.id}-${subItem.label}`}
                                                    className="gap-xs flex flex-col"
                                                >
                                                    {subItem.title && (
                                                        <span className="text-body-subtle font-body-secondary px-xs">
                                                            {subItem.title}
                                                        </span>
                                                    )}
                                                    <div className={cn(itemElemClasses, 'gap-s p-xs rounded-s')}>
                                                        <Icon name={subItem.icon.name} size="xl" />
                                                        {subItem.id === 'phone_support' ? (
                                                            <span>{subItem.label}</span>
                                                        ) : (
                                                            <Link
                                                                target={
                                                                    // eslint-disable-next-line no-extra-boolean-cast
                                                                    !!subItem.isBlankTargetOnLink ? '_blank' : '_parent'
                                                                }
                                                                href={
                                                                    subItem.id === 'email_support'
                                                                        ? `mailto:${subItem.route}?subject=${EMAIL_SUBJECT.replaceAll(' ', '%20')}`
                                                                        : (subItem.route ?? '')
                                                                }
                                                            >
                                                                <span>{subItem.label}</span>
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </PopoverContent>
                                )}
                                {(idx + 1) % 2 === 0 && idx !== menuOptions.length - 1 && <Divider className="my-s" />}
                            </Popover>
                        </div>
                    )
            )}
        </div>
    );
};

MenuItems.displayName = 'MenuItems';

export default MenuItems;

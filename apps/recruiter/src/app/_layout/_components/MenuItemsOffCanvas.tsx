'use client';

import React, { useCallback, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button, Divider, Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { useLogoutHandler } from '@/app/login/_hooks/useLogoutHandler';

import { IdMenuT } from '../_types';
import { menuOptions } from '../constants';
import UserInfo from './UserInfo';

const itemElemClasses = 'flex flex-row items-center text-on-action cursor-pointer hover:bg-surface-list-item-hover';

const MenuItemsOffCanvas: React.FC = () => {
    const [subMenuOpen, setSubMenuOpen] = useState<IdMenuT>();
    const router = useRouter();
    const { logoutHandler } = useLogoutHandler();

    const handleClick = useCallback(
        async ({ route, isSubMenu, id }: { route?: string; isSubMenu?: boolean; id?: IdMenuT }) => {
            if (isSubMenu) {
                setSubMenuOpen(id);

                return;
            }

            if (route) {
                router.push(route);

                return;
            }

            if (id === 'sign_out') {
                await logoutHandler();
            }
        },
        [logoutHandler, router]
    );

    if (subMenuOpen) {
        const menu = menuOptions.find((m) => m.id === subMenuOpen);

        return (
            <div className="p-s flex h-full w-full flex-col overflow-y-auto">
                <Button
                    type="button"
                    variant="text"
                    color="primary"
                    iconSize="lg"
                    size="sm"
                    icon="chevron_backward"
                    className="gap-xs textsize-body-s flex items-center self-start"
                    onClick={() => {
                        // eslint-disable-next-line no-undefined
                        setSubMenuOpen(undefined);
                    }}
                >
                    Back
                </Button>

                <div className="animate-fade-in gap-s p-m bg-surface-primary leading-xxs flex flex-col">
                    {menu?.subMenu?.map((subItem) => (
                        <div key={`${subItem.id}-${subItem.label}`} className="gap-xs flex flex-col">
                            {subItem.title && (
                                <span className="text-body-subtle font-body-secondary px-xs">{subItem.title}</span>
                            )}
                            <div className={cn(itemElemClasses, 'gap-s p-xs rounded-s')}>
                                <Icon name={subItem.icon.name} size="xl" />
                                {subItem.id === 'email_support' ? (
                                    <span>{subItem.label}</span>
                                ) : (
                                    <Link
                                        // eslint-disable-next-line no-extra-boolean-cast
                                        target={!!subItem.isBlankTargetOnLink ? '_blank' : '_parent'}
                                        href={
                                            subItem.id === 'phone_support'
                                                ? `tel:${subItem.route}`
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
            </div>
        );
    }

    const firstSubMenuIndex = menuOptions.findIndex((item) => !!item.subMenu);

    return (
        <div className="p-s flex h-full w-full flex-col overflow-y-auto">
            <UserInfo />
            <Divider className="my-s" />
            {menuOptions.map(({ icon, label, id, route, subMenu }, idx) => {
                const displayDivider = idx === firstSubMenuIndex;
                const lastElem = idx === menuOptions.length - 1;

                return (
                    <div key={`${id}-${idx}`} className={cn('w-full', lastElem && 'mt-auto mb-[25%]')}>
                        {displayDivider && <Divider className="my-s" />}
                        <div
                            className={cn(itemElemClasses, 'gap-l p-xs leading-s justify-between rounded-s')}
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleClick({ route: route, id, isSubMenu: !!subMenu });
                            }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(ev) => {
                                if (ev.key === 'Enter' || ev.key === ' ') {
                                    ev.preventDefault();
                                    ev.stopPropagation();
                                    handleClick({ route: route, id, isSubMenu: !!subMenu });
                                }
                            }}
                        >
                            <div className="gap-s flex items-center">
                                <Icon name={icon.name} size="xl" />
                                <span>{label}</span>
                            </div>
                            {subMenu && <Icon name="chevron_right" size="xl" />}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

MenuItemsOffCanvas.displayName = 'MenuItemsOffCanvas';

export default MenuItemsOffCanvas;

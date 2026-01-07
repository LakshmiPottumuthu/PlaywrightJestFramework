'use client';

import React from 'react';

import { Divider } from '@cv-library/ui';

import MenuItems from './MenuItems';
import UserInfo from './UserInfo';

const UserMenu: React.FC = () => (
    <div className="p-s border-action-tertiary rounded-m bg-surface-page flex h-full w-[300px] flex-col">
        <UserInfo />
        <Divider className="my-s" />
        <div className="bg-surface-page">
            <MenuItems />
        </div>
    </div>
);

UserMenu.displayName = 'UserMenu';

export default UserMenu;

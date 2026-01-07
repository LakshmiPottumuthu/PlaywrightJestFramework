'use client';

import React from 'react';

import { useGetTokenInfo } from '../hooks/useGetTokenInfo';

const UserInfo: React.FC = () => {
    const { tokenData } = useGetTokenInfo();

    return (
        <div className="py-xs leading-3-xs gap-xxs flex flex-col">
            <span className="text-heading textsize-body-m font-body font-semibold">{tokenData?.name}</span>
            <span className="text-body-subtle font-body textsize-body-s">{tokenData?.email}</span>
        </div>
    );
};

UserInfo.displayName = 'UserInfo';

export default UserInfo;

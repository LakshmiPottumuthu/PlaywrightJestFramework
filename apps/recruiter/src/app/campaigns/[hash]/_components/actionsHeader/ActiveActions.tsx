'use client';

import React from 'react';

import { useAuthStoreLocalPersist } from '@/_store/auth/authStore';

import { AdminActions } from './AdminActions';
import DownloadAction from './DownloadAction';

export const ActiveActions: React.FC = () => {
    // Update later to get real user role info when BE is ready, for now we take it from localStorage
    const { isAdminUser } = useAuthStoreLocalPersist();

    return (
        <div className="gap-s flex flex-row">
            {!!isAdminUser && <AdminActions />}
            <DownloadAction />
        </div>
    );
};

ActiveActions.displayName = 'ActiveActions';

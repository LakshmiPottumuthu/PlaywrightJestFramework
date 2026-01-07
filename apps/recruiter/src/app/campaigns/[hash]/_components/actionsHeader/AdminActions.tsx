'use client';

import React from 'react';

import { EditAction } from './EditAction';
import { PauseAction } from './PauseAction';

export const AdminActions: React.FC = () => (
    <div className="gap-s flex flex-row">
        <PauseAction />
        <EditAction />
    </div>
);

AdminActions.displayName = 'AdminActions';

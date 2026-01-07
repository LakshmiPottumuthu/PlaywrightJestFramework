import React, { useState } from 'react';

import { useDialog } from '@/hooks/useDialog';

import { ActionButton } from './ActionButton';
import { PauseCampaignDialog } from './Dialogs/PauseCampaignDialog';

export const PauseAction: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);

    const { isOpen, open, close } = useDialog();

    const handlePause = async () => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log('Campaign Paused');
        setIsLoading(false);
        close();
    };

    return (
        <>
            <ActionButton onClick={open} icon="pause" buttonColor="green" variant="filled" iconFill={1} />
            <PauseCampaignDialog isLoading={isLoading} open={isOpen} onClose={close} onSubmit={handlePause} />
        </>
    );
};

PauseAction.displayName = 'PauseAction';

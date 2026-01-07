'use client';

import { useDialog } from '@/hooks/useDialog';

import { ActionButton } from '../actionsHeader/ActionButton';
import { ManageCampaignJobsDialog } from './ManageCampaignJobsDialog';

export function ManageCampaignJobsAction() {
    const { close, isOpen, open } = useDialog();

    return (
        <>
            <ActionButton onClick={open} icon="settings" buttonColor="green" variant="filled" iconFill={1} />
            <ManageCampaignJobsDialog open={isOpen} onClose={close} />
        </>
    );
}

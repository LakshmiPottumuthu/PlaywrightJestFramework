import React from 'react';

import { FormikHelpers } from 'formik/dist/types';

import { useCampaignsStoreLocal } from '@/_store/campaigns/campaignsStore';
import { useDialog } from '@/hooks/useDialog';

import { ActionButton } from './ActionButton';
import { EditCampaignDialog } from './Dialogs/EditCampaignDialog';
import { INPUT_MIN_VALUE } from './Dialogs/utils/constants';
import { EditCampaignDetailsDialog } from './Dialogs/utils/types';

export const EditAction: React.FC = () => {
    const { isOpen, open, close } = useDialog();

    const { dailyCap, name, totalBudget } = useCampaignsStoreLocal();

    const onSubmitEditCampaignDetails = async (
        values: EditCampaignDetailsDialog,
        { setSubmitting }: FormikHelpers<EditCampaignDetailsDialog>
    ) => {
        setSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate async operation
        console.log('Edit Campaign Details Submitted:', values);
        setSubmitting(false);
        close();
    };

    return (
        <>
            <ActionButton onClick={open} icon="tune" buttonColor="green" variant="filled" iconFill={1} />
            <EditCampaignDialog
                onSubmit={onSubmitEditCampaignDetails}
                open={isOpen}
                onClose={close}
                totalBudget={totalBudget}
                initialValues={{ name, dailyCap, totalBudget: INPUT_MIN_VALUE }}
            />
        </>
    );
};

EditAction.displayName = 'EditAction';

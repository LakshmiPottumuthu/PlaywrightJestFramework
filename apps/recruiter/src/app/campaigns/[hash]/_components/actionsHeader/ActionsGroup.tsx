import React from 'react';

import { CAMPAIGN_STATE, CampaignState } from '@/services/_types/campaigns';

import { ActiveActions } from './ActiveActions';
import DraftActions from './DraftActions';

interface ActionsGroupProps {
    state: CampaignState;
}

const ActionsGroup = ({ state }: ActionsGroupProps) => {
    switch (state) {
        case CAMPAIGN_STATE.DRAFT:
            return <DraftActions />;
        case CAMPAIGN_STATE.ACTIVE:
            return <ActiveActions />;
        default:
            return null;
    }
};

export default ActionsGroup;

import * as yup from 'yup';

import { MAX_NUMBER_CONST, MIN_NUMBER_CONST } from '@/app/campaigns/create/_constants';

import { EditCampaignDetailsDialog } from './types';

const editCampaignDetailsSchema: yup.ObjectSchema<EditCampaignDetailsDialog> = yup.object({
    name: yup
        .string()
        .required('Campaigns must have a display name')
        .min(1, 'Campaigns must have a display name')
        .max(40, 'Campaign name cannot be longer than 40 characters'),
    totalBudget: yup
        .number()
        .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
        .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`)
        .optional(),
    dailyCap: yup
        .number()
        .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
        .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`)
        .optional(),
});

export { editCampaignDetailsSchema };

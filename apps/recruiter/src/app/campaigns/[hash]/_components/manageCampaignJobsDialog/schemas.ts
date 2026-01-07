import * as yup from 'yup';

import { MAX_NUMBER_CONST, PRICE_MODEL_CONFIG } from '@/app/campaigns/create/_constants';
import { CAMPAIGN_BUDGET } from '@/services/_types/campaigns';

export const createSettingsValidationSchema = (priceModel: string = CAMPAIGN_BUDGET.CPA) => {
    const baseBidSchema = yup
        .number()
        .transform((value, original) => (String(original).trim() === '' ? null : value))
        .min(
            priceModel === CAMPAIGN_BUDGET.CPC ? PRICE_MODEL_CONFIG.cpc.min : PRICE_MODEL_CONFIG.cpa.min,
            ({ min }) => `Minimum bid is $${min.toFixed(2)}`
        )
        .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`);

    return yup.object().shape({
        activeJobs: yup.array().of(
            yup.object().shape({
                bid_value: baseBidSchema.required('This field is required.'),
            })
        ),

        draftJobs: yup.array().of(
            yup.object().shape({
                job_hash: yup.string().required(),
                bid_value: baseBidSchema.test('required-if-selected', 'This field is required.', function (value) {
                    const { job_hash } = this.parent;
                    const context = this.options.context || {};
                    const selectedDraftJobIds = context.selectedDraftJobIds || [];
                    const isSelected = selectedDraftJobIds.includes(job_hash);

                    return !isSelected || value != null;
                }),
            })
        ),

        selectedDraftJobIds: yup.array().of(yup.string()).default([]),
    });
};

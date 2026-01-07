import * as yup from 'yup';

import { CampaignJobReference } from '@/services/_types/campaigns';

import { MAX_NUMBER_CONST, MIN_NUMBER_CONST, PRICE_MODEL_CONFIG } from '../../_constants';
import {
    CostDetails,
    CostFilterOption,
    CreateCampaignForm,
    CreateFeedCampaignForm,
    FeedCampaign,
    FeedCampaignBudget,
    FeedCampaignCustomizeSelection,
    FeedOption,
    JobTitleType,
    LocationType,
} from '../../feed/types';
import { CreateManualCampaignForm, ManualCampaignBudget, ManualJobSelection } from '../../manual/types';
import { CampaignDetails, CostType } from '../../types';
import { BidSettingsData } from './../../manual/types';

const campaignDetailsSchema: yup.ObjectSchema<CampaignDetails> = yup.object({
    name: yup
        .string()
        .required('Please provide a campaign name')
        .max(40, 'Campaign name cannot be longer than 40 characters'),
});

const feedCampaignConfiguration: yup.ObjectSchema<FeedCampaign> = yup.object({
    feed: yup.string().required(),
    feedOption: yup.mixed<FeedOption>().oneOf(['entire_feed', 'customise_selection']).required(),
});

const feedCostDetailsSchema: yup.ObjectSchema<CostDetails> = yup
    .object({
        costType: yup.mixed<CostType>().oneOf(['cpa', 'cpc']).optional(),
        filterOption: yup.mixed<CostFilterOption>().oneOf(Object.values(CostFilterOption)).optional(),
        min: yup.number().when('filterOption', {
            is: (filter: CostFilterOption) =>
                filter === CostFilterOption.BETWEEN || filter === CostFilterOption.OUTSIDE,
            then: (schema) =>
                schema
                    .required('Please provide a minimum')
                    .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
                    .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`),
            otherwise: (schema) => schema.optional(),
        }),
        max: yup.number().when('filterOption', {
            is: (filter: CostFilterOption) =>
                filter === CostFilterOption.BETWEEN || filter === CostFilterOption.OUTSIDE,
            then: (schema) =>
                schema
                    .required('Please provide a maximum')
                    .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
                    .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`),
            otherwise: (schema) => schema.optional(),
        }),
        exact: yup.number().when('filterOption', {
            is: (filter: CostFilterOption) => filter === CostFilterOption.EXACT,
            then: (schema) =>
                schema
                    .required('Please provide an exact value')
                    .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
                    .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`),
            otherwise: (schema) => schema.optional(),
        }),
    })
    .test('cost-details-minmax', 'error state for cost details', function (value: CostDetails | undefined) {
        const min = value?.min;
        const max = value?.max;
        const exact = value?.exact;
        const filter = value?.filterOption;
        const base = this.path ? `${this.path}.` : '';

        if (filter === CostFilterOption.BETWEEN || filter === CostFilterOption.OUTSIDE) {
            if (min == null && max == null) return true;

            if (min === 0) {
                return this.createError({ path: `${base}min`, message: 'Must be greater than 0' });
            }

            if (max === 0) {
                return this.createError({ path: `${base}max`, message: 'Must be greater than 0' });
            }

            if (min != null && max != null && (min > max || max < min || max === min)) {
                return false;
            }
        }

        if (filter === CostFilterOption.EXACT) {
            if (exact != null && exact === 0) {
                return this.createError({ path: `${base}exact`, message: 'Must be greater than 0' });
            }
        }

        return true;
    });

const feedCampaignConfigurationSchema: yup.ObjectSchema<FeedCampaignCustomizeSelection> = yup.object({
    jobReferenceOption: yup.mixed<CampaignJobReference>().oneOf(['exclude', 'include']).required(),
    location: yup.array<LocationType>().optional(),
    jobTitleKeywords: yup.array<JobTitleType>().optional(),
    contractType: yup.array().of(yup.string().required()).optional(),
    costDetails: feedCostDetailsSchema.optional(),
});

const feedCampaignBudgetSchema: yup.ObjectSchema<FeedCampaignBudget> = yup.object({
    totalBudget: yup
        .number()
        .min(0.01, `Please provide a campaign budget`)
        .required('Please provide a campaign budget')
        .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`),
    dailyBudget: yup
        .number()
        .optional()
        .when('totalBudget', (totalBudget, schema) =>
            totalBudget && typeof totalBudget[0] === 'number'
                ? schema
                      .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
                      .max(totalBudget[0], 'Daily budget must be less than total budget')
                : schema
                      .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
                      .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`)
        ),
    priceModel: yup.mixed<CostType>().oneOf(['cpa', 'cpc']).optional(),
});

const createCampaignFormSchema: yup.ObjectSchema<CreateCampaignForm> = campaignDetailsSchema;

const feedConfigurationSchemaMerged = feedCampaignConfiguration.concat(feedCampaignConfigurationSchema);

const createFeedCampaignFormSchema: yup.ObjectSchema<CreateFeedCampaignForm> = campaignDetailsSchema
    .concat(feedConfigurationSchemaMerged)
    .concat(feedCampaignBudgetSchema);

const createFeedCampaignBasedOnSteps = (step: number) => {
    switch (step) {
        case 0:
            return createCampaignFormSchema;
        case 1:
            return createCampaignFormSchema.concat(feedConfigurationSchemaMerged);
        case 2:
            return createFeedCampaignFormSchema;
        default:
            return createFeedCampaignFormSchema;
    }
};

const manualJobSelectionSchema: yup.ObjectSchema<ManualJobSelection> = yup.object({
    selectedJobIds: yup
        .array()
        .of(yup.string().required())
        .min(1, 'Add jobs to the campaign to continue')
        .required('Selection is required'),
});

const manualCampaignBidSettingsSchema: yup.ObjectSchema<BidSettingsData> = yup.object({
    job_hash: yup.string().required('Job hash is required'),
    bidValue: yup
        .number()
        .required('Please provide a bid value')
        .when('$priceModel', (priceModel, schema) => {
            const minValue =
                priceModel && priceModel[0] === 'cpc' ? PRICE_MODEL_CONFIG.cpc.min : PRICE_MODEL_CONFIG.cpa.min;

            return schema.min(
                minValue,
                `Minimum bid for ${priceModel && priceModel[0] === 'cpc' ? 'CPC' : 'CPA'} jobs is $${minValue.toFixed(2)}`
            );
        })
        .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`),
});

const manualCampaignBudgetSchema: yup.ObjectSchema<ManualCampaignBudget> = yup.object({
    totalBudget: yup
        .number()
        .min(0.01, `Please provide a campaign budget`)
        .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`)
        .required('Please provide a campaign budget'),
    dailyBudget: yup
        .number()
        .optional()
        .when('totalBudget', (totalBudget, schema) =>
            totalBudget && typeof totalBudget[0] === 'number' && totalBudget[0] > MIN_NUMBER_CONST
                ? schema
                      .optional()
                      .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
                      .max(totalBudget[0], 'Daily budget must be less than total budget')
                : schema
                      .min(MIN_NUMBER_CONST, `Must be greater than ${MIN_NUMBER_CONST}`)
                      .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`)
        ),
    priceModel: yup.mixed<CostType>().oneOf(['cpa', 'cpc']).required(),
    bid: yup
        .number()
        .required('This field is required. Please provide a baseline bid for your campaign jobs')
        .when('$priceModel', (priceModel, schema) => {
            const minValue =
                priceModel && priceModel[0] === 'cpc' ? PRICE_MODEL_CONFIG.cpc.min : PRICE_MODEL_CONFIG.cpa.min;

            return schema.min(
                minValue,
                `Minimum bid for ${priceModel && priceModel[0] === 'cpc' ? 'CPC' : 'CPA'} jobs is $${minValue.toFixed(2)}`
            );
        })
        .max(MAX_NUMBER_CONST, `Must be less than ${MAX_NUMBER_CONST}`),
    bidSettingsData: yup.array().of(manualCampaignBidSettingsSchema).required(),
});

const createManualCampaignFormSchema: yup.ObjectSchema<CreateManualCampaignForm> = campaignDetailsSchema
    .concat(manualJobSelectionSchema)
    .concat(manualCampaignBudgetSchema);

const createManualCampaignBasedOnSteps = (step: number) => {
    switch (step) {
        case 0:
            return campaignDetailsSchema;
        case 1:
            return campaignDetailsSchema.concat(manualJobSelectionSchema);
        case 2:
            return createManualCampaignFormSchema;
        default:
            return createManualCampaignFormSchema;
    }
};
export {
    createCampaignFormSchema,
    createFeedCampaignFormSchema,
    manualCampaignBudgetSchema,
    createFeedCampaignBasedOnSteps,
    createManualCampaignFormSchema,
    createManualCampaignBasedOnSteps,
};

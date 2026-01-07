'use client';

import React from 'react';

import { usePathname } from 'next/navigation';

import { OptionButtonProps, OptionButtonsPanel } from '@cv-library/ui';
import { Field, FieldProps, useFormikContext } from 'formik';

import { CAMPAIGN_TYPE } from '@/services/_types/campaigns';

import { PRICE_MODEL_CONFIG, PRICE_MODEL_VARIANTS } from '../_constants';
import { CostType, CreateFeedCampaignForm } from '../feed/types';
import { CampaignSectionTitle, OptionPanelContent } from './';
import ManualBudgetContainer from './createCampaignForm/manual/BudgetContainer';

interface PricingModelProps {
    costType?: CostType;
}

const pricingModelOptions = (costType?: CostType): OptionButtonProps[] => {
    const isCPC = costType === 'cpc';
    const isCPA = costType === 'cpa';

    return [
        {
            value: PRICE_MODEL_VARIANTS.CPA,
            disabled: isCPC,
            content: (
                <OptionPanelContent
                    title="CPA (Cost Per Application)"
                    icon="person_add"
                    tooltipText="You pay each time a candidate completes an application for one of your jobs."
                />
            ),
        },
        {
            value: PRICE_MODEL_VARIANTS.CPC,
            disabled: isCPA,
            content: (
                <OptionPanelContent
                    title="CPC (Cost Per Click)"
                    icon="highlight_mouse_cursor"
                    tooltipText="You're charged when candidates click or engage with your job."
                />
            ),
        },
    ];
};

const PricingModel: React.FC<PricingModelProps> = ({ costType }) => {
    const { setFieldValue } = useFormikContext<CreateFeedCampaignForm>();
    const pathName = usePathname();

    return (
        <div className="gap-l flex flex-col">
            <CampaignSectionTitle
                title="Pricing Model"
                description={'Pricing models and bids are set by your configured feed - information only.'}
            />
            <Field name="priceModel" id="priceModel">
                {({ field }: FieldProps) => (
                    <OptionButtonsPanel
                        {...field}
                        options={pricingModelOptions(costType)}
                        onChange={(value) => {
                            setFieldValue('bid', PRICE_MODEL_CONFIG[value as CostType]?.default || 0);
                            if (pathName.includes(CAMPAIGN_TYPE.MANUAL)) {
                                setFieldValue('priceModel', value);
                            }
                        }}
                    />
                )}
            </Field>
            {pathName.includes(CAMPAIGN_TYPE.MANUAL) && <ManualBudgetContainer />}
        </div>
    );
};

PricingModel.displayName = 'PricingModel';

export default PricingModel;

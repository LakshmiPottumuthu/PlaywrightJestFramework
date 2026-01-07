'use client';

import React from 'react';

import { useFormikContext } from 'formik';

import FormField from '@/app/_shared/FormField';

import { CreateFeedCampaignForm } from '../../../feed/types';
import CampaignSectionTitle from '../../CampaignSectionTitle';

const Budget: React.FC = () => {
    const { setFieldValue, values, errors } = useFormikContext<CreateFeedCampaignForm>();

    return (
        <div className={'gap-l flex flex-col'}>
            <CampaignSectionTitle title="Budget" />
            <div className={'gap-xl flex flex-col'}>
                <FormField
                    name={'totalBudget'}
                    label="Total Campaign Budget ($)"
                    showClearIcon={false}
                    inputProps={{
                        placeholder: 'e.g 5,000',
                        helperText: 'Total amount available for this campaign',
                        icon: { name: 'attach_money', position: 'left', size: 'lg' },
                        type: 'number',
                        onValueChange: (value) => {
                            setFieldValue('totalBudget', value);
                        },
                        error: errors.totalBudget,
                        value: values.totalBudget !== 0.0 ? values.totalBudget : '',
                    }}
                />
                <FormField
                    name={'dailyBudget'}
                    label="Daily Budget Cap ($)"
                    showClearIcon={false}
                    inputProps={{
                        placeholder: 'e.g 250',
                        helperText: 'Maximum spend per day (leave blank for no daily limit)',
                        icon: { name: 'attach_money', position: 'left', size: 'lg' },
                        type: 'number',
                        onValueChange: (value) => {
                            setFieldValue('dailyBudget', value);
                        },
                        value: values.dailyBudget && values.dailyBudget !== 0.0 ? values.dailyBudget : '',
                        optionalTag: true,
                    }}
                />
            </div>
        </div>
    );
};

Budget.displayName = 'Budget';

export default Budget;

'use client';

import React from 'react';

import { useFormikContext } from 'formik';

import FormField from '@/app/_shared/FormField';

import { CreateManualCampaignForm } from '../../../manual/types';
import BudgetTable from './BudgetTable';

const BudgetContainer: React.FC = () => {
    const { setFieldValue, values } = useFormikContext<CreateManualCampaignForm>();

    return (
        <div className={'gap-l flex flex-col'}>
            <FormField
                name={'bid'}
                label="Default Bid ($)"
                showClearIcon={false}
                inputProps={{
                    placeholder: 'e.g 5.00',
                    icon: { name: 'attach_money', position: 'left', size: 'lg' },
                    type: 'number',
                    onValueChange: (value) => {
                        setFieldValue('bid', value);
                    },
                    value: values.bid !== 0.0 ? values.bid : '',
                }}
            />

            <BudgetTable />
        </div>
    );
};

BudgetContainer.displayName = 'BudgetContainer';

export default BudgetContainer;

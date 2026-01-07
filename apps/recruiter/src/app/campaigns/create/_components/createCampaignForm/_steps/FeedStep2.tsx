'use client';

import React from 'react';

import { Divider, Dropdown, OptionButtonProps, OptionButtonsPanel } from '@cv-library/ui';
import { Field, type FieldProps, useFormikContext } from 'formik';

import { FEED_OPTIONS } from '@/app/campaigns/create/_constants';
import { CreateFeedCampaignForm } from '@/app/campaigns/create/feed/types';

import CampaignPageTitle from '../../CampaignPageTitle';
import CustomiseCostSelection from '../feed/CustomiseCostSelection';

export const feedOptions: { label: string; value: string }[] = [
    { value: '45', label: 'Maxihire ATS Feed (45 Jobs)' },
    { value: '30', label: 'Another Field (30 Jobs)' },
];

const feedRadioOptions = (jobCount: string, display: boolean): OptionButtonProps[] => [
    {
        value: FEED_OPTIONS.ENTIRE_FEED,
        title: `Include Entire Feed (${jobCount} Jobs)`,
        icon: 'database',
    },
    {
        value: FEED_OPTIONS.CUSTOMISE_SELECTION,
        title: 'Customise Your Selection',
        icon: 'tune',
        description: 'Use filters to isolate only specific jobs or criteria you want in this campaign.',
        extraContent: display ? <CustomiseCostSelection /> : null,
    },
];

export default function FeedStep2() {
    const { values, setFieldValue } = useFormikContext<CreateFeedCampaignForm>();

    return (
        <div className="gap-xl flex flex-col">
            <CampaignPageTitle
                icon="database_search"
                title="Configure Feed"
                disableDivider
                description="Select a feed to add to this campaign - all jobs are included by default. Alternatively you can customise your selection."
            />
            <Divider className="py-xs" />
            <Field name="feed" id="feed">
                {({ field, meta }: FieldProps) => {
                    const error = meta.touched && meta.error ? meta.error : '';

                    return (
                        <Dropdown
                            {...field}
                            error={error}
                            helperText="API feed • Last updated: 2025-10-13T08:00:00Z"
                            initialSelectedValue={feedOptions?.[0]}
                            onChange={(e) => {
                                const { value, name } = e.target;
                                setFieldValue(name, value);
                            }}
                            label="Select Feed"
                            options={feedOptions}
                            placeholder="Select Feed"
                            leadingIcon="database"
                        />
                    );
                }}
            </Field>
            <Field name="feedOption" id="feedOption">
                {({ field, form }: FieldProps) => {
                    const selectedOption = field.value;

                    return (
                        <OptionButtonsPanel
                            options={feedRadioOptions(values.feed, selectedOption === FEED_OPTIONS.CUSTOMISE_SELECTION)}
                            value={selectedOption}
                            onChange={(value) => {
                                form.setFieldValue('feedOption', value);
                            }}
                        />
                    );
                }}
            </Field>
        </div>
    );
}

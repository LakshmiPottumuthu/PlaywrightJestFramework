'use client';

import React, { useState } from 'react';

import { Divider, MultiSelectAutocomplete, MultiSelectItem, OptionButtonsPanel, OptionsGroup } from '@cv-library/ui';
import { Field, type FieldProps, useFormikContext } from 'formik';

import { cn } from '@/_lib/utils';
import { mockLoadOptions } from '@/app/campaigns/utils';

import { JOB_TITLE_KEYWORDS, LOCATION_COUNTRIES, contractTypeOptions, jobReferenceOptions } from '../../../_constants';
import { CreateFeedCampaignForm } from '../../../feed/types';
import CostInput from './CostInput';

const CustomiseCostSelection: React.FC = () => {
    const { setFieldValue } = useFormikContext<CreateFeedCampaignForm>();
    const [selectedLocation, setSelectedLocation] = useState<MultiSelectItem[]>([]);
    const [selectedJobTitleKeywords, setSelectedJobTitleKeywords] = useState<MultiSelectItem[]>([]);

    return (
        <div className="p-l">
            <div className={cn('gap-l flex flex-col')}>
                <Divider />
                <Field name="jobReferenceOption" id="jobReferenceOption">
                    {({ field }: FieldProps) => (
                        <OptionButtonsPanel
                            {...field}
                            className="px-m"
                            options={jobReferenceOptions}
                            optionClassName="p-xxs border-0 shadow-none"
                            onChange={(value) => setFieldValue('jobReferenceOption', value)}
                        />
                    )}
                </Field>
                <Divider />
            </div>
            <div className={cn('gap-xxl flex flex-col')}>
                <Field name="location" id="location">
                    {({ field, meta }: FieldProps) => {
                        const error = meta.touched && meta.error ? meta.error : '';

                        return (
                            <MultiSelectAutocomplete
                                {...field}
                                error={error}
                                selectedItems={selectedLocation}
                                onSelectionChange={(items) => {
                                    const mapper = items.map((item) => ({ name: item.label, hash: item.value }));
                                    setFieldValue('location', mapper);
                                    setSelectedLocation(items);
                                }}
                                placeholder="Start typing city/town/zip"
                                label="Location"
                                optionalTag
                                icon={[
                                    { name: 'location_on', position: 'left' },
                                    { name: 'add', position: 'right' },
                                ]}
                                minChars={0}
                                chipListProps={{
                                    iconName: 'filter_alt',
                                }}
                                emptyContent={'No options available'}
                                loadOptions={(e) => mockLoadOptions(e.searchQuery, LOCATION_COUNTRIES)}
                            />
                        );
                    }}
                </Field>
                <Field name="jobTitleKeywords" id="jobTitleKeywords">
                    {({ field, meta }: FieldProps) => {
                        const error = meta.touched && meta.error ? meta.error : '';

                        return (
                            <MultiSelectAutocomplete
                                {...field}
                                error={error}
                                selectedItems={selectedJobTitleKeywords}
                                onSelectionChange={(items) => {
                                    const mapper = items.map((item) => ({ name: item.label, hash: item.value }));
                                    setFieldValue('jobTitleKeywords', mapper);
                                    setSelectedJobTitleKeywords(items);
                                }}
                                placeholder="e.g. Intern, Temporary"
                                label="Job Title Keywords"
                                optionalTag
                                icon={[
                                    { name: 'business_center', position: 'left' },
                                    { name: 'add', position: 'right' },
                                ]}
                                minChars={0}
                                chipListProps={{
                                    iconName: 'filter_alt',
                                }}
                                emptyContent={'No options available'}
                                loadOptions={(e) => mockLoadOptions(e.searchQuery, JOB_TITLE_KEYWORDS)}
                            />
                        );
                    }}
                </Field>
                <Field name="contractType" id="contractType">
                    {({ field }: FieldProps) => (
                        <div className={'gap-s flex flex-col'}>
                            <label
                                htmlFor="contractType"
                                className={
                                    'text-body leading-s font-body-secondary textsize-body-s gap-xs flex flex-row items-center'
                                }
                            >
                                Contract Type <span className="font-body-primary text-subtle">(Optional)</span>
                            </label>
                            <OptionsGroup
                                {...field}
                                value={field.value}
                                onChange={(value) => setFieldValue('contractType', value)}
                                name="contractType"
                                type="checkbox"
                                variant="button"
                                options={contractTypeOptions}
                                orientation="horizontal"
                            />
                        </div>
                    )}
                </Field>
                {/* Depending on Selected Feed, we should display CPA or CPC */}
                <CostInput label="CPA (Cost Per Application)" name="cpa" />
            </div>
        </div>
    );
};

CustomiseCostSelection.displayName = 'CustomiseCostSelection';

export default CustomiseCostSelection;

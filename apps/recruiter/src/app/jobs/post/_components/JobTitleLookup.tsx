import { ChangeEvent, type ComponentProps } from 'react';

import { Autocomplete, AutocompleteProps, InputProps, ListBoxOption } from '@cv-library/ui';

import { type GetAutocompleteTitleResponse } from '@/services/job-search/job-search.service';

const getJobTitlesByTerm: ComponentProps<typeof Autocomplete>['loadOptions'] = async (event) => {
    const term = event.searchQuery;

    const res = await fetch(`/api/job-search/autocomplete?query=${term}`);
    if (!res.ok) {
        return [];
    }

    const data: GetAutocompleteTitleResponse = await res.json();
    const options: ListBoxOption[] = data.map((title, i) => ({ id: i, label: title, value: title }));

    return options;
};

interface JobTitleLookupType extends Omit<InputProps, 'onSelect' | 'value'> {
    value: string;
    onChange: AutocompleteProps['onChange'];
}

const JobTitleLookup = (props: JobTitleLookupType) => {
    const handleChange: ComponentProps<typeof Autocomplete>['onSelect'] = (event) => {
        props?.onChange?.(event.originalEvent as unknown as ChangeEvent<HTMLInputElement>);
    };

    return (
        <Autocomplete
            autoComplete="off"
            loadOptions={getJobTitlesByTerm}
            icon={{ name: 'business_center', position: 'left', size: 'lg' }}
            label="Job title"
            placeholder="e.g. Warehouse Manager"
            required
            {...props}
            onSelect={handleChange}
        />
    );
};

export default JobTitleLookup;

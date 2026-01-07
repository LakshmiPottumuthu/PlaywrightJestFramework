import { type ComponentProps } from 'react';

import { Autocomplete, AutocompleteProps, ListBoxOption } from '@cv-library/ui';
import { useFormikContext } from 'formik';

import { SearchResponse } from '@/services/_types/location';

import { CreateJobForm } from '../_types';

const LOCATION_SEARCH_RESULT_LIMIT = '10';

const loadLocationOptions: ComponentProps<typeof Autocomplete>['loadOptions'] = async (
    event
): Promise<ListBoxOption[]> => {
    if (!event.searchQuery) return [];

    const params = new URLSearchParams();
    params.append('q', event.searchQuery);
    params.append('limit', LOCATION_SEARCH_RESULT_LIMIT);

    const response = await fetch(`/api/locations/suggest?${params}`);
    if (!response.ok) {
        throw new Error('Failed to suggest locations');
    }

    const locationData: SearchResponse = await response.json();
    const options = locationData.map((location) => ({ label: location.display_name, value: location.hash }));

    return options;
};

interface LocationLookupType extends Omit<AutocompleteProps, 'loadOptions'> {
    value: string;
}

const LocationLookup = (props: LocationLookupType) => {
    const { values } = useFormikContext<CreateJobForm>();

    return (
        <Autocomplete
            autoComplete="off"
            loadOptions={loadLocationOptions}
            icon={{ name: 'business_center', position: 'left', size: 'lg' }}
            label="City/Town/ZIP"
            placeholder={values.usState ? 'Enter your city or ZIP code' : 'Please select a state (above)'}
            required
            {...props}
        />
    );
};

export default LocationLookup;

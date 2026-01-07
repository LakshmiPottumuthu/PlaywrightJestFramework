import { ListBoxOption, SecondaryInfoItem } from '@cv-library/ui';

export const mockLoadOptions = async (query: string, options: ListBoxOption[]): Promise<ListBoxOption[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    if (!query) return options;

    return options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()));
};

export const heroCardNumberValue = (
    value: number | undefined | null
): { value: string; variant: SecondaryInfoItem['variant'] } => ({
    value: value && !isNaN(value) ? `${value}` : 'N/A',
    variant: value && !isNaN(value) ? 'number' : 'text',
});

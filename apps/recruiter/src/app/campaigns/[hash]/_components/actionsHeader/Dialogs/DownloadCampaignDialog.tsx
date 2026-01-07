import { ComponentProps, useState } from 'react';

import {
    Button,
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    Input,
    OptionsGroup,
} from '@cv-library/ui';

import { CampaignDuration } from '@/_store/campaigns/campaignsStore';
import { formatDateForInput } from '@/utils';

import { DOWNLOAD_TYPES } from './utils/constants';
import { DownloadOption, DownloadValueType } from './utils/types';

interface DownloadCampaignDialogProps extends Pick<ComponentProps<typeof Dialog>, 'open' | 'onClose'> {
    duration?: CampaignDuration;
    isLoading?: boolean;
    onOptionChange: (value: DownloadOption) => void;
    onSubmit: VoidFunction;
    selectedOption: DownloadOption;
}

interface InputErrors {
    from?: string;
    to?: string;
}

const options = [
    { label: 'Entire campaign duration', value: DOWNLOAD_TYPES.ENTIRE },
    { label: 'Last 30 days', value: DOWNLOAD_TYPES.LAST_30_DAYS },
    { label: 'Specific date range', value: DOWNLOAD_TYPES.RANGE },
];

export const DownloadCampaignDialog = ({
    duration,
    isLoading,
    onClose,
    onOptionChange,
    onSubmit,
    open,
    selectedOption,
}: DownloadCampaignDialogProps) => {
    const [errors, setErrors] = useState<InputErrors>({});

    const handleOptionChange = (value: string | string[]) =>
        onOptionChange({ ...selectedOption, value: value as DownloadValueType });

    const handleDateChange = (field: 'from' | 'to', value: string) => {
        const newOption = { ...selectedOption, [field]: value };
        const newErrors: InputErrors = {};

        if (!newOption.from) newErrors.from = 'From date is required';
        else if (newOption.to && newOption.from > newOption.to) newErrors.from = 'From date cannot exceed To date';

        if (!newOption.to) newErrors.to = 'To date is required';
        else if (newOption.from && newOption.to < newOption.from) newErrors.to = 'To date must be after From date';

        setErrors(newErrors);
        onOptionChange(newOption);
    };

    const handleClose = () => {
        setErrors({});
        onClose?.();
    };

    const minDate = formatDateForInput(duration?.start);
    const maxDate = formatDateForInput(duration?.end);
    const isButtonDisabled = !selectedOption.value || isLoading || !!(errors.from || errors.to);

    return (
        <Dialog size="sm" open={open} onClose={handleClose} className="lg:max-h-[98vh]!">
            <DialogHeader>
                <DialogTitle>Download Campaign Report</DialogTitle>
            </DialogHeader>
            <DialogContent className="pb-xl">
                <p>
                    To download a .csv file containing reporting data for this campaign, please specify the date range
                    you want included:
                </p>
                <OptionsGroup
                    className="mt-m"
                    name="downloadCampaign"
                    onChange={handleOptionChange}
                    options={options}
                    orientation="vertical"
                    type="radio"
                    value={selectedOption.value}
                />
                {selectedOption.value === DOWNLOAD_TYPES.RANGE && (
                    <div className="gap-s mt-xs flex">
                        <Input
                            className="w-[6.25rem]"
                            label="From"
                            name="from"
                            error={errors.from}
                            max={maxDate}
                            min={minDate}
                            onChange={(e) => handleDateChange('from', e.target.value)}
                            placeholder="mm/dd/yyyy"
                            required
                            type="date"
                            value={selectedOption.from || ''}
                        />
                        <Input
                            className="w-[6.25rem]"
                            label="To"
                            name="to"
                            error={errors.to}
                            max={maxDate}
                            min={minDate}
                            onChange={(e) => handleDateChange('to', e.target.value)}
                            placeholder="mm/dd/yyyy"
                            required
                            type="date"
                            value={selectedOption.to || ''}
                        />
                    </div>
                )}
            </DialogContent>
            <DialogFooter className="flex-col md:flex-row">
                <Button color="tertiary" className="flex-1" onClick={handleClose}>
                    Cancel
                </Button>
                <Button
                    className="flex-3"
                    color="secondary"
                    disabled={isButtonDisabled}
                    icon="download"
                    iconSize="lg"
                    onClick={onSubmit}
                    type="button"
                >
                    Download .csv
                </Button>
            </DialogFooter>
        </Dialog>
    );
};

DownloadCampaignDialog.displayName = 'DownloadCampaignDialog';

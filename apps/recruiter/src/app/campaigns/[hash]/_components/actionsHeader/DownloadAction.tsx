import React, { useEffect, useMemo, useState } from 'react';

import { useCampaignsStoreLocal } from '@/_store/campaigns/campaignsStore';
import { useDialog } from '@/hooks/useDialog';
import { formatDateForInput } from '@/utils';

import { ActionButton } from './ActionButton';
import { DownloadCampaignDialog } from './Dialogs/DownloadCampaignDialog';
import { DOWNLOAD_TYPES } from './Dialogs/utils/constants';
import { DownloadOption, DownloadValueType } from './Dialogs/utils/types';

const DownloadAction = () => {
    const { duration, hash } = useCampaignsStoreLocal();

    const initialOption = useMemo(
        () => ({
            value: '' as DownloadValueType,
            from: formatDateForInput(duration?.start),
            to: formatDateForInput(duration?.end),
        }),
        [duration?.start, duration?.end]
    );

    const [selectedOption, setSelectedOption] = useState<DownloadOption>(initialOption);
    const [isLoading, setIsLoading] = useState(false);

    const { isOpen, open, close } = useDialog();

    const handleDownload = async () => {
        if (!selectedOption.value) return;

        setIsLoading(true);

        const payload =
            selectedOption.value === DOWNLOAD_TYPES.RANGE
                ? { from: selectedOption.from, to: selectedOption.to }
                : selectedOption.value;

        console.log(`Download Campaign with the hash: ${hash} and payload:`, payload);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log('Download Campaign completed');

        // TODO: Add/Fix the API and uncomment when the actual download logic is implemented
        // const response = await downloadCampaignReport(hash, payload);
        // const downloadedFile = response?.data;
        // const dataFormat = downloadedFile?.mime || 'application/pdf';

        // const link = document.createElement('a');
        // link.download = downloadedFile?.name;
        // link.href = `data:${dataFormat};base64,` + encodeURI(downloadedFile?.file?.data);
        // link.click();

        setIsLoading(false);
        close();
    };

    const handleCancel = () => {
        setSelectedOption(initialOption);
        close();
    };

    useEffect(() => {
        setSelectedOption(initialOption);
    }, [initialOption]);

    return (
        <>
            <ActionButton onClick={open} icon="download" />
            <DownloadCampaignDialog
                duration={duration}
                isLoading={isLoading}
                onClose={handleCancel}
                onOptionChange={setSelectedOption}
                onSubmit={handleDownload}
                open={isOpen}
                selectedOption={selectedOption}
            />
        </>
    );
};

export default DownloadAction;

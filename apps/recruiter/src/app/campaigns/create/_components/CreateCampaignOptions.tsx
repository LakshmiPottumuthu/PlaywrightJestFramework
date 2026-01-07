'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { Button, Notification } from '@cv-library/ui';
import OptionButtonsPanel from '@cv-library/ui/components/OptionButtonsPanel';

import { ROUTES } from '@/constants/routes';
import { CAMPAIGN_TYPE } from '@/services/_types/campaigns';

const options = [
    {
        value: CAMPAIGN_TYPE.FEED,
        title: 'Use a Feed',
        icon: 'database',
        description:
            'Import jobs automatically from your existing feed. You can exclude jobs by location, title, tags, and other filters.',
    },
    {
        value: CAMPAIGN_TYPE.MANUAL,
        title: 'Manually Add Jobs',
        icon: 'highlight_mouse_cursor',
        description:
            'Select from your existing job library or create new job ads manually. Each job can have its own custom bid and settings.',
    },
];

export default function CreateCampaignOptions() {
    const [selectedOption, setSelectedOption] = useState('');
    const router = useRouter();

    return (
        <>
            <OptionButtonsPanel
                className="mt-xxl"
                onChange={setSelectedOption}
                options={options}
                value={selectedOption}
            />
            <Button
                className="mt-l"
                color="secondary"
                disabled={!selectedOption}
                icon="arrow_forward"
                iconSize="md"
                onClick={() => router.push(`${ROUTES.CAMPAIGNS.CREATE}/${selectedOption}`)}
            >
                Set Up Campaign
            </Button>
            <Notification
                className="mt-xxl"
                closeable={false}
                message={
                    <>
                        <span className="font-semibold">Important:</span> Once selected, the job source type cannot be
                        changed for this campaign. Feed and manual jobs cannot be mixed in the same campaign.
                    </>
                }
            />
        </>
    );
}

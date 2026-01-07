import Image from 'next/image';

import TwoColumnsLayout from '@/app/_shared/TwoColumnsLayout';

import CreateCampaignOptions from './_components/CreateCampaignOptions';

export default function CampaignsCreatePage() {
    return (
        <TwoColumnsLayout
            leftContent={
                <>
                    <h1 className="textsize-display-m font-heading font-semibold">
                        <span className="textsize-heading-s text-resume-blue space mb-s block">Create Campaign</span>
                        <span className="font-display leading-m">First, select a source for your jobs</span>
                    </h1>
                    <p className="mt-s textsize-body-m text-body-subtle">
                        Choose how you’d like to add jobs to this campaign
                    </p>
                    <CreateCampaignOptions />
                </>
            }
            rightContent={
                <div className="mx-auto max-w-[85%]">
                    <Image
                        alt="Create Campaign Image"
                        src="/images/create_campaign.svg"
                        width={532}
                        height={480}
                        priority
                    />
                </div>
            }
        />
    );
}

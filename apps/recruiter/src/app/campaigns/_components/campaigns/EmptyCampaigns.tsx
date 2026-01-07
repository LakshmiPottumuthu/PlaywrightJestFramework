import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';

export default function EmptyCampaigns() {
    return (
        <div className="px-m py-xxl border-primary flex min-h-[34rem] items-center justify-center border-t">
            <div className="text-center">
                <Image
                    src="/images/campaign_empty.svg"
                    alt="Empty Campaigns Image"
                    className="mx-auto"
                    height={200}
                    priority={false}
                    width={200}
                />
                <p className="textsize-body-m text-body-subtle mb-l">Oops! You don’t have any campaigns yet.</p>
                <Button color="tertiary" icon="add" iconSize="md" as={Link} href={ROUTES.CAMPAIGNS.CREATE}>
                    Create a Campaign Now
                </Button>
            </div>
        </div>
    );
}

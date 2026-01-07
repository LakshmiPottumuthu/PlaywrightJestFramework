'use client';

import Link from 'next/link';

import { Button, Icon } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';

export default function CampaignsActions() {
    return (
        <div className="gap-l mb-l flex flex-col md:flex-row md:items-baseline md:justify-between">
            <div>
                <h1 className="gap-s textsize-display-s font-heading flex items-center font-semibold">
                    <Icon name="campaign" size="xxl" />
                    My Campaigns
                </h1>
                <p className="textsize-body-m text-body-subtle mt-s">
                    Manage recruitment campaigns, budgets, and performance
                </p>
            </div>
            <div className="gap-s flex flex-col md:flex-row md:items-center">
                <Button icon="add" iconSize="md" as={Link} href={ROUTES.FEEDS.ADD} variant="outline">
                    Add a New Feed
                </Button>
                <Button icon="add" iconSize="md" as={Link} href={ROUTES.CAMPAIGNS.CREATE}>
                    New Campaign
                </Button>
            </div>
        </div>
    );
}

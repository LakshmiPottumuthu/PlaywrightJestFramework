'use client';

import React from 'react';

import Link from 'next/link';

import { Button, Icon } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';

const HeaderSection = () => (
    <>
        <div className="mb-s flex w-full items-center justify-between">
            <div className="gap-m flex items-center">
                <Icon color="text-default" name="business_center" size="xxl" />
                <h1 className="textsize-display-s font-display font-semibold">My Jobs</h1>
            </div>
            <Button
                as={Link}
                icon={<Icon color="text-default-inverse mt-[0.1rem]" name="add" size="lg" />}
                href={ROUTES.JOBS.POST}
            >
                New job
            </Button>
        </div>
        <span className="text-body-subtle textsize-body-m leading-body-m">
            Create and manage your jobs here, helping you to find great candidates
        </span>
    </>
);

export default HeaderSection;

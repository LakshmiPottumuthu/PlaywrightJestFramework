import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Button, Icon } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';

const EmptyContent = () => (
    <div className="flex min-h-[32rem] flex-col items-center justify-center">
        <Image
            src={'/images/no_jobs_cart_table.svg'}
            alt=""
            width={200}
            height={160}
            priority
            className="h-40 w-50 cursor-pointer"
        />
        <div className="gap-l p-s flex flex-col items-center justify-center">
            <span className="text-body-subtle textsize-body-m">You don&apos;t have any jobs yet.</span>
            <Button
                as={Link}
                color="tertiary"
                icon={<Icon name="add" fill={1} size="lg" />}
                iconSize="lg"
                href={ROUTES.JOBS.POST}
            >
                Post a new job now
            </Button>
        </div>
    </div>
);

export default EmptyContent;

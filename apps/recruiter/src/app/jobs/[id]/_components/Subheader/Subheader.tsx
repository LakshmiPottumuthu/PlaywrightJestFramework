'use client';

import Link from 'next/link';

import { Icon } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';

import { useSubheaderStore } from './store/useSubheaderStore';

const Subheader = () => {
    const { job } = useSubheaderStore();
    const { title, hash, reference } = job;

    return (
        <div className="bg-surface-primary-blue text-default-inverse p-l flex w-full justify-between">
            <span className="flex items-center gap-5">
                <Link href={ROUTES.JOBS.ID(hash)}>
                    <Icon name="arrow_back" size="xxl" />
                </Link>
                <span className="flex items-baseline gap-3">
                    <span className="textsize-heading-l font-semibold">{title}</span>
                    <span className="textsize-body-s">{reference}</span>
                </span>
            </span>
            <span>
                {/* To be switched on once boost jobs cta behaviour is known */}
                {/* <Button icon="rocket_launch" iconSize="lg" color="tertiary" variant="filled">
                    Boost job
                </Button> */}
            </span>
        </div>
    );
};

export default Subheader;

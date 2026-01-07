'use client';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { Button, Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { ROUTES } from '@/constants/routes';
import { useDialog } from '@/hooks/useDialog';

import { BACK_BUTTON_PATHNAMES, menuLinks } from '../constants';
import { getBackButton } from '../utils/getBackButton';
import { ExitDialog } from './ExitDialog';

const HREF = ROUTES.JOBS.ROOT;

const LogoLeftSide: React.FC<{ logo: string }> = ({ logo }) => {
    const router = useRouter();
    const pathName = usePathname();

    const { isOpen, open, close } = useDialog();

    const showMenu = !getBackButton(pathName);

    const backButton = getBackButton(pathName);
    const showConfirmationDialog = !!backButton;

    return (
        <div className="gap-xl flex flex-row items-center">
            <Link href={!showConfirmationDialog ? HREF : ''} {...(showConfirmationDialog && { onClick: open })}>
                <Image
                    src={logo}
                    alt="ResumeLibrary Logo"
                    width={180}
                    height={32}
                    priority
                    className="h-[23px] w-[130px] md:h-8 md:w-[180px]"
                />
            </Link>
            {showMenu && (
                <div className="gap-l flex-row items-center max-lg:hidden lg:flex">
                    {menuLinks.map((link) => (
                        <Button
                            className={cn(
                                'text-default-inverse px-xxs rounded-[0] border-b hover:bg-[transparent]',
                                pathName === link?.route
                                    ? 'border-b-[currentColor]'
                                    : 'border-b-[transparent] hover:border-b-[currentColor]'
                            )}
                            as={Link}
                            color="tertiary"
                            href={link?.route as string}
                            icon={<Icon color="text-default-inverse mt-[0.1rem]" name={link.icon.name} size="lg" />}
                            key={link.label}
                            variant="text"
                        >
                            {link.label}
                        </Button>
                    ))}
                    <Button
                        as={Link}
                        className="text-default-inverse hover:bg-surface-action-primary-hover border-default-inverse rounded-m"
                        color="tertiary"
                        href={ROUTES.JOBS.POST}
                        icon={<Icon name="add" fill={1} size="lg" color="text-default-inverse" />}
                        iconSize="lg"
                        variant="outline"
                    >
                        New job
                    </Button>
                </div>
            )}
            {showConfirmationDialog && (
                <ExitDialog
                    open={isOpen}
                    onClose={close}
                    label={BACK_BUTTON_PATHNAMES[backButton]}
                    onPrimaryClick={() => router.push(HREF)}
                />
            )}
        </div>
    );
};

LogoLeftSide.displayName = 'LogoLeftSide';

export default LogoLeftSide;

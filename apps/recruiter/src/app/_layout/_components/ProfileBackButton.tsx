'use client';

import React from 'react';

import { useRouter } from 'next/navigation';

import { Button, Icon } from '@cv-library/ui';

import { useDialog } from '@/hooks/useDialog';

import { ExitDialog } from './ExitDialog';

interface ProfileBackButtonProps {
    label: string;
}

const ProfileBackButton: React.FC<ProfileBackButtonProps> = ({ label }) => {
    const router = useRouter();
    const { isOpen, open, close } = useDialog();

    return (
        <>
            <Button
                className="hover:bg-surface-action-primary-hover focus-visible:outline-1 focus-visible:outline-blue-700 focus-visible:outline-solid"
                onClick={open}
                variant="text"
            >
                <div className="gap-s align-center flex flex-row items-center">
                    <Icon name="login" color="text-default-inverse" />
                    <span className="text-default-inverse">Exit {label}</span>
                </div>
            </Button>
            <ExitDialog open={isOpen} onClose={close} label={label} onPrimaryClick={() => router.back()} />
        </>
    );
};

ProfileBackButton.displayName = 'ProfileBackButton';

export default ProfileBackButton;

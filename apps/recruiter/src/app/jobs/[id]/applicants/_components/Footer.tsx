'use client';

import React, { useEffect } from 'react';

import Link from 'next/link';

import { Button, Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { useResizeDevice } from '@/hooks/useResizeDevice';
import { useDocument } from '@/services/documents/documents.queries';
import { useFileLink } from '@/services/files/files.queries';

import { useSelectedApplicantStore } from '../store/useSelectedApplicant';

interface FooterProps {
    className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
    const { selectedApplicant } = useSelectedApplicantStore();

    const { data: doc, isLoading: isDocLoading } = useDocument(selectedApplicant?.['candidate.resume']);
    const { refetch, data: resumeFile, isLoading: isFileUrlLoading } = useFileLink(doc?.file_hash);

    const { isMobile, isMobileOrTablet, windowWidth, deviceType } = useResizeDevice();
    useEffect(() => {
        if (doc?.file_hash) {
            refetch();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [doc]);

    const email = selectedApplicant?.['user.email'] || '';
    const phone = selectedApplicant?.['candidate.phone'] || '';

    const isLoading = isDocLoading || isFileUrlLoading;

    const desktopFooter = () => (
        <>
            <Button href={`tel:${phone}`} as={Link} variant="text" icon={<Icon name={'phone'} size="lg" />}>
                {phone}
            </Button>
            <Button
                as={Link}
                color="primary"
                disabled={isLoading}
                className="w-full max-w-84"
                target="_blank"
                download
                href={resumeFile?.url || ''}
                icon={<Icon name={'docs'} size="lg" />}
            >
                Open Resume
            </Button>
            <Button
                as={Link}
                href={`mailto:${email}`}
                variant="text"
                icon={<Icon name={'email'} size="lg" className="w-full max-w-300" />}
            >
                {email}
            </Button>
        </>
    );

    const touchDeviceFooter = () => {
        if (windowWidth <= 768) {
            return (
                <div className="gap-m flex w-full flex-row items-center justify-center">
                    <Button
                        variant="text"
                        as={Link}
                        href={`tel:${phone}`}
                        icon={<Icon name={'phone'} size="lg" />}
                        className={cn(deviceType === 'mobilePortrait' && 'px-0!')}
                    >
                        {deviceType !== 'mobilePortrait' && 'Phone'}
                    </Button>

                    <Button
                        variant="text"
                        as={Link}
                        href={`mailto:${email}`}
                        icon={<Icon name={'email'} size="lg" />}
                        className={cn(deviceType === 'mobilePortrait' && 'px-0!')}
                    >
                        {deviceType !== 'mobilePortrait' && 'Email'}
                    </Button>
                    <Button
                        href={resumeFile?.url || ''}
                        download
                        target="_blank"
                        as={Link}
                        color="primary"
                        icon={<Icon name={'docs'} size="lg" />}
                        className="grow-3"
                    >
                        Open Resume
                    </Button>
                </div>
            );
        }

        return desktopFooter();
    };

    const content = () => {
        if (isMobile || isMobileOrTablet) {
            return touchDeviceFooter();
        }

        return desktopFooter();
    };

    return (
        <footer
            role="contentinfo"
            className={cn(
                `p-l bg-surface-page border-primary pointer-events-auto fixed bottom-0 z-0 w-[stretch] border-t object-bottom sm:w-[-webkit-fill-available]`,
                className
            )}
        >
            <div className="gap-xxl flex w-full items-center justify-center">{content()}</div>
        </footer>
    );
};

Footer.displayName = 'Footer';

export default Footer;

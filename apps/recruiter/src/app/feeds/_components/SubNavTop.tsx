'use client';

import { usePathname, useRouter } from 'next/navigation';

import { Icon } from '@cv-library/ui';

import { ExitDialog } from '@/app/_layout/_components/ExitDialog';
import { SUBNAV_ALLOWED_PATHNAMES } from '@/app/_layout/constants';
import { useDialog } from '@/hooks/useDialog';

interface SubNavTopProps {
    show?: boolean;
    backPath?: string;
    backCta?: string;
    children?: React.ReactNode;
}

export const SubNavTop = ({ show, backPath, backCta, children }: SubNavTopProps) => {
    const pathName = usePathname();
    const router = useRouter();

    const { isOpen, open, close } = useDialog();

    const isAllowedPath = Object.keys(SUBNAV_ALLOWED_PATHNAMES).some((route) => pathName.includes(route));

    if (show || isAllowedPath)
        return (
            <div className="relative -mr-5 mb-10 -ml-5 flex w-[calc(100%+2.5rem)] flex-0 items-center justify-between py-5 max-[1200px]:px-3 max-lg:bg-blue-50 min-[1200px]:px-10">
                {backPath && (
                    <div className="flex items-center gap-2">
                        <Icon
                            onClick={() => open()}
                            name="arrow_back"
                            size="xl"
                            className="cursor-pointer rounded-md px-2 py-2 hover:bg-gray-200"
                        />
                        {backCta && <span className="textsize-heading-m font-semibold min-lg:hidden">{backCta}</span>}
                        <ExitDialog
                            label={'feedConfigureBack'}
                            open={isOpen}
                            onClose={close}
                            onPrimaryClick={() => router.push(backPath)}
                        />
                    </div>
                )}
                {children}
            </div>
        );

    return null;
};

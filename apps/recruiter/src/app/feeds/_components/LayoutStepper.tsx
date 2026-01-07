'use client';

import { usePathname } from 'next/navigation';

import { Button, Icon, Stepper } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

import { FEED_SETUP_STEPS } from '../configure/_constants';

export const ConfigureSteps = ({ position }: { position: string }) => {
    const pathname = usePathname();
    const currentStep = FEED_SETUP_STEPS.findIndex((step) => pathname.includes(step.path)) + 1;

    return (
        <div
            className={cn(
                position === 'top' && 'py-0 pr-1 max-lg:flex lg:hidden',
                position === 'bottom' && 'max-lg:hidden lg:flex'
            )}
        >
            <Stepper orientation="horizontal" currentStep={currentStep} items={FEED_SETUP_STEPS} />
        </div>
    );
};

export const LayoutStepper = ({ error = null }: { error?: string | null }) => {
    const buttonText = 'Confirm Settings, Proceed to Review';
    const buttonTextMobile = 'Proceed, Review';

    return (
        <div className="flex w-full items-center justify-between">
            <ConfigureSteps position="bottom" />
            <div className="flex flex-1 items-center justify-end gap-4">
                {error && (
                    <div className="text-error inline-flex items-center gap-2 max-xl:hidden!">
                        <Icon name="warning" size="lg" className="icon-error" />
                        {error}
                    </div>
                )}
                <Button
                    className="rounded-md"
                    color={'secondary'}
                    icon="check"
                    iconPosition="left"
                    iconSize="md"
                    size="md"
                    variant="filled"
                    type="submit"
                    form="configure-feed-form"
                >
                    <span className="max-lg:hidden">{buttonText}</span>
                    <span className="lg:hidden">{buttonTextMobile}</span>
                </Button>
            </div>
        </div>
    );
};

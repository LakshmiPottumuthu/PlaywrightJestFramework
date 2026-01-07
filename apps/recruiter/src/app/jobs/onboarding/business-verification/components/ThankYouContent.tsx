'use client';

import Image from 'next/image';

import { Button, DialogContent, DialogFooter, Divider } from '@cv-library/ui';

interface Props {
    onClose: () => void;
    isLoading: boolean;
}

export function ThankYouContent({ onClose, isLoading }: Props) {
    return (
        <>
            <DialogContent className="m-auto flex h-full max-h-[95vh] w-full !max-w-[95vw] flex-col items-center !px-0 xl:w-[687px]">
                <Image
                    src="/images/onboarding-flow-thank-you.svg"
                    alt="onboarding-flow-thank-you"
                    width={400}
                    height={400}
                    priority
                    className="h-[126px] w-[190px] object-contain md:h-[284px] md:w-[320px] xl:h-[354px] xl:w-[400px]"
                />
                <div className="gap-m flex flex-col items-center">
                    <h2 className="textsize-display-s font-display font-semibold">Thank You!</h2>
                    <p className="textsize-heading-m font-semibold">We are checking your details.</p>
                    <p className="textsize-body-l text-center">
                        We’ll be in touch shortly to confirm your identity and get you set up to start hiring great
                        talent.
                    </p>
                </div>
            </DialogContent>
            <Divider />
            <DialogFooter className="pt-l !px-0 py-0">
                <Button
                    variant="filled"
                    className="rounded-m w-full sm:!w-auto"
                    color="secondary"
                    onClick={onClose}
                    disabled={isLoading}
                >
                    Close
                </Button>
            </DialogFooter>
        </>
    );
}

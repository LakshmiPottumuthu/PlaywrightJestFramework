import React from 'react';

import Image from 'next/image';

import { Button, Dialog, DialogContent, DialogFooter } from '@cv-library/ui';

interface WelcomeModalProps {
    onBegin: () => void;
}

const WelcomeModal = ({ onBegin }: WelcomeModalProps) => (
    <Dialog
        open={true}
        className="p-xl h-full max-h-[95vh] w-full !max-w-[95vw] sm:!h-[328px] sm:!w-[608px] md:!h-[624px] md:!w-[736px] lg:!h-[624px] lg:!w-[650px] xl:!h-[656px] xl:!w-[648px] 2xl:!h-[840px] 2xl:!w-[464px]"
        size="xl"
    >
        <DialogContent className="gap-xl flex flex-col items-center !px-0 py-0 sm:items-start">
            <div className="gap-l flex w-full flex-col items-center sm:!flex-row sm:!items-center md:!flex md:!flex-col">
                <Image
                    src="/images/onboarding-flow-welcome.svg"
                    alt="onboarding-flow-welcome"
                    width={300}
                    height={300}
                    priority
                    className="object-contain sm:h-[160px] sm:w-[200px] md:h-[240px] md:w-[300px]"
                />
                <h2 className="font-display textsize-display-s leading-display-s self-start font-semibold tracking-wider">
                    Great to see you! Let’s get started...
                </h2>
            </div>

            <div className="gap-s flex flex-col sm:text-left">
                <p className="textsize-body-l leading-body-l font-regular">
                    Before you can post a job, we need to verify your business.
                </p>
                <p className="textsize-body-l leading-body-l font-regular">
                    Please provide some details about your company — these details can also be used to begin building
                    your company profile, helping to attract candidates to your job posts!
                </p>
            </div>
        </DialogContent>

        <DialogFooter className="flex justify-center !px-0 py-0">
            <Button
                className="rounded-m leading-body-m w-full font-semibold"
                color="secondary"
                icon="verified_user"
                iconSize="lg"
                onClick={onBegin}
            >
                Begin Verification
            </Button>
        </DialogFooter>
    </Dialog>
);

export default WelcomeModal;

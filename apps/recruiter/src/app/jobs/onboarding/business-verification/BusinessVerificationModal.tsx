'use client';

import { useState } from 'react';

import { Dialog, DialogClose, DialogHeader, DialogTitle, Divider } from '@cv-library/ui';

import { ThankYouContent } from './components/ThankYouContent';
import { VerificationForm } from './components/VerificationForm';
import { BusinessVerificationStep } from './types';

interface BusinessVerificationModalProps {
    onComplete: () => void;
    isLoading: boolean;
}

export function BusinessVerificationModal({ onComplete, isLoading }: BusinessVerificationModalProps) {
    const [step, setStep] = useState<BusinessVerificationStep>('form');

    const handleVerificationSuccess = () => {
        setStep('thank-you');
    };

    const handleClose = () => {
        if (isLoading) return;
        onComplete();
    };

    return (
        <Dialog
            open
            className="p-m md:p-l h-full max-h-[95vh] w-full !max-w-[95vw] sm:!h-[328px] sm:!w-[608px] md:!h-[894px] md:!w-[736px] lg:!h-[704px] lg:!w-[650px] xl:!h-[704px] xl:!w-[1094px] 2xl:!h-[984px] 2xl:!w-[924px]"
            size="xl"
            onClose={handleClose}
            closeOnBackdropClick={step === 'thank-you' && !isLoading}
        >
            <DialogHeader className="pb-l !px-0 py-0">
                <DialogTitle>Business Verification</DialogTitle>
                {step === 'thank-you' && <DialogClose />}
            </DialogHeader>
            <Divider />
            {step === 'form' ? (
                <VerificationForm onSuccess={handleVerificationSuccess} />
            ) : (
                <ThankYouContent onClose={handleClose} isLoading={isLoading} />
            )}
        </Dialog>
    );
}

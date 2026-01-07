'use client';

import React, { useEffect, useState } from 'react';

import { useSession } from 'next-auth/react';

import { useOrganisation, useSearchOrganisations } from '@/services/organisations/organisations.queries';

import WelcomeModal from './WelcomeModal';
import { BusinessVerificationModal } from './business-verification/BusinessVerificationModal';

type OnboardingStep = 'welcome' | 'verification' | 'completed' | null;

const OnboardingModal = () => {
    const { data: session } = useSession();

    const {
        data: userOrganisations,
        isLoading: isUserOrganisationsLoading,
        isFetching,
        // eslint-disable-next-line no-undefined
    } = useSearchOrganisations(session?.user?.id ? { owner: session.user.id } : undefined, {
        enabled: !!session?.user?.id,
    });

    const orgHash = userOrganisations?.orgs?.[0]?.org_hash;
    const { data: organisation, isLoading: isOrganisationLoading } = useOrganisation(orgHash ?? '');

    const [isVerifying, setIsVerifying] = useState(false);
    const [step, setStep] = useState<OnboardingStep>(null);

    useEffect(() => {
        if (isUserOrganisationsLoading || isOrganisationLoading) return;
        if (isVerifying) return;

        if (!organisation) {
            setStep('welcome');

            return;
        }

        const status = organisation.status;
        if (status && ['pending', 'active'].includes(status)) {
            setStep('completed');

            return;
        }

        setStep('welcome');
    }, [organisation, isOrganisationLoading, isUserOrganisationsLoading, isVerifying]);

    const handleBegin = () => {
        setIsVerifying(true);
        setStep('verification');
    };

    const handleComplete = () => {
        setIsVerifying(false);
        setStep('completed');
    };

    return (
        <>
            {step === 'welcome' && <WelcomeModal onBegin={handleBegin} />}
            {step === 'verification' && (
                <BusinessVerificationModal
                    onComplete={handleComplete}
                    isLoading={isUserOrganisationsLoading || isFetching}
                />
            )}
        </>
    );
};

export default OnboardingModal;

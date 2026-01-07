'use client';

import { useSession } from 'next-auth/react';

import { Button, DialogContent, DialogFooter, Divider } from '@cv-library/ui';
import { Form, Formik } from 'formik';

import {
    useCreateOrganisation,
    useOrganisation,
    useSearchOrganisations,
    useVerifyOrganisation,
} from '@/services/organisations/organisations.queries';

import { verificationSchema } from '../schemas';
import { BusinessVerificationFormValues } from '../types';
import { BusinessVerificationAddressSection } from './BusinessVerificationAddressSection';
import { BusinessVerificationInfoSection } from './BusinessVerificationInfoSection';
import HeaderContent from './HeaderContent';

interface Props {
    onSuccess: () => void;
}

const INITIAL_VALUES: BusinessVerificationFormValues = {
    companyName: '',
    companyPhoneNumber: '',
    companyPhoneNumberFormatted: '',
    companyWebsite: '',
    noWebsite: false,
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
};

const FORM_ID = 'verification-form';

export function VerificationForm({ onSuccess }: Props) {
    const { data: session } = useSession();
    const { data: userOrganisations, isLoading: isUserOrganisationsLoading } = useSearchOrganisations(
        // eslint-disable-next-line no-undefined
        session?.user?.id ? { owner: session.user.id } : undefined,
        { enabled: !!session?.user?.id }
    );

    const orgHash = userOrganisations?.orgs?.[0]?.org_hash;
    const { data: organisation } = useOrganisation(orgHash ?? '');
    const createOrganisationMutation = useCreateOrganisation();
    const verifyOrganisation = useVerifyOrganisation();

    const handleSubmit = async (
        values: BusinessVerificationFormValues,
        { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }
    ) => {
        try {
            const payload = {
                ...values,
                website: values.noWebsite ? null : values.companyWebsite,
            };

            const response = await createOrganisationMutation.mutateAsync({
                name: payload.companyName,
                owner_user_hash: session?.user.id ?? '',
                contact: {
                    phone: payload.companyPhoneNumberFormatted,
                },
            });

            await verifyOrganisation.mutateAsync(response.org_hash ?? '');

            onSuccess();
        } catch (e) {
            console.log('failed to submit the form', e);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Formik
            initialValues={
                organisation
                    ? {
                          companyName: organisation.name ?? '',
                      }
                    : INITIAL_VALUES
            }
            enableReinitialize
            validationSchema={verificationSchema}
            onSubmit={handleSubmit}
        >
            {({ isSubmitting }) => (
                <>
                    <DialogContent className="justify-between !px-0 py-0">
                        <HeaderContent />
                        <Form id={FORM_ID} className="gap-2xl py-xl m-auto flex flex-col xl:w-[687px]">
                            <BusinessVerificationInfoSection />
                            <Divider className="my-s" />
                            <BusinessVerificationAddressSection />
                        </Form>
                        <Divider />
                    </DialogContent>
                    <Divider />
                    <DialogFooter className="pt-l !px-0 py-0">
                        <Button
                            type="submit"
                            form={FORM_ID}
                            icon="check_circle"
                            iconSize="lg"
                            variant="filled"
                            className="rounded-m w-full sm:!w-auto"
                            disabled={
                                createOrganisationMutation.isPending || isSubmitting || isUserOrganisationsLoading
                            }
                        >
                            Submit for Verification
                        </Button>
                    </DialogFooter>
                </>
            )}
        </Formik>
    );
}

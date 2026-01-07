'use client';

import React from 'react';

import { useSession } from 'next-auth/react';

import { Button, Icon, Spinner } from '@cv-library/ui';
import { Form, Formik } from 'formik';

import { notify } from '@/_lib/notify';
import {
    useOrganisation,
    useSearchOrganisations,
    useUpdateOrganisation,
} from '@/services/organisations/organisations.queries';

import { CompanySettingsInfoSection } from './SettingsCompanyInfoSection';
import { SettingsCompanyFormValues } from './_types';
import { verificationSchema } from './schemas';

const INITIAL_VALUES: SettingsCompanyFormValues = {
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

const CompanyProfilePage = () => {
    const { data: session } = useSession();
    const { data: userOrganisations, isLoading: isUserOrganisationsLoading } = useSearchOrganisations(
        // eslint-disable-next-line no-undefined
        session?.user?.id ? { owner: session.user.id } : undefined,
        { enabled: !!session?.user?.id }
    );

    const orgHash = userOrganisations?.orgs?.[0]?.org_hash;
    const {
        data: organisation,
        isLoading: isOrganisationLoading,
        isFetching: isOrganisationFetching,
    } = useOrganisation(orgHash ?? '');
    const updateOrganisationMutation = useUpdateOrganisation();

    const handleSubmit = (values: SettingsCompanyFormValues) => {
        updateOrganisationMutation.mutate(
            {
                hash: organisation?.org_hash ?? '',
                body: {
                    name: values.companyName,
                    contact: values.companyPhoneNumberFormatted
                        ? {
                              phone: values.companyPhoneNumberFormatted,
                              email: session?.user.email ?? '',
                          }
                        : null,
                    account_hash: organisation?.account_hash ?? '',
                    ledger_hash: organisation?.ledger_hash ?? '',
                },
            },
            {
                onSuccess: () => {
                    notify({ message: 'Company profile successfully updated', type: 'success' });
                },
            }
        );
    };

    const formInitialValues = organisation
        ? {
              companyName: organisation.name ?? '',
              companyPhoneNumber: organisation?.contact?.phone ?? '',
              companyPhoneNumberFormatted: organisation?.contact?.phone ?? '',
          }
        : INITIAL_VALUES;

    const isFormLoading = isOrganisationLoading || isOrganisationFetching || isUserOrganisationsLoading;

    return (
        <Formik
            key={organisation?.org_hash ?? 'empty'}
            initialValues={formInitialValues}
            enableReinitialize
            validationSchema={verificationSchema}
            onSubmit={handleSubmit}
        >
            {({ dirty, isValid }) => (
                <Form className="gap-2xl py-xl m-auto flex flex-col xl:w-[687px]">
                    {isFormLoading ? (
                        <div className="flex justify-center">
                            <Spinner name={'progress_activity'} />
                        </div>
                    ) : (
                        <>
                            <div className="gap=l flex flex-col">
                                <div className="gap-m flex flex-col">
                                    <span className="gap-s color-text-heading textsize-heading-l font-heading flex cursor-default flex-row items-center font-semibold">
                                        <Icon name="article_person" size="xxl" />
                                        Company Profile
                                    </span>

                                    <CompanySettingsInfoSection />
                                </div>

                                {/* TODO: bring back after MVP */}
                                {/* <Divider className="my-l" /> */}
                                {/* <CompanySettingsAddressSection /> */}
                                <div className="mt-l flex">
                                    <Button
                                        disabled={!dirty || updateOrganisationMutation.isPending || !isValid}
                                        color="secondary"
                                        type="submit"
                                        className="min-w-36"
                                    >
                                        {updateOrganisationMutation.isPending ? (
                                            <Spinner name="progress_activity" className="text-black" size="xs" />
                                        ) : (
                                            'Save Changes'
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </Form>
            )}
        </Formik>
    );
};

export default CompanyProfilePage;

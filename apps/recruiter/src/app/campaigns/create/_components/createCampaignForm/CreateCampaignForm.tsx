'use client';

import React, { useMemo, useState } from 'react';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

import { Chip, Icon, Stepper } from '@cv-library/ui';
import { Form, Formik, FormikErrors, FormikHelpers, FormikTouched } from 'formik';

import { notify } from '@/_lib/notify';
import StickyFooter from '@/components/StickyFooter';
import { ROUTES } from '@/constants/routes';
import { useFormStep } from '@/hooks/useFormStep';
import { CAMPAIGN_TYPE, CampaignType } from '@/services/_types/campaigns';
import { useCreateJobCampaign, useUpdateJob } from '@/services/job-ads/job-ads.queries';
import { useOrganisation, useSearchOrganisations } from '@/services/organisations/organisations.queries';

import { FLOW_MAP, PRICE_MODEL_VARIANTS } from '../../_constants';
import type { CreateFeedCampaignForm } from '../../feed/types';
import { CreateManualCampaignForm } from '../../manual/types';
import CampaignLayout from '../CampaignLayout';
import SubmitButton from './SubmitButton';
import SummaryInfo from './SummaryInfo';
import FeedStep2, { feedOptions } from './_steps/FeedStep2';
import Step1 from './_steps/Step1';
import Step3 from './_steps/Step3';
import { feedInitialValues, manualInitialValues } from './initialValues';
import ManualJobSelection from './manual/ManualJobSelection';
import { createFeedCampaignBasedOnSteps, createManualCampaignBasedOnSteps } from './schemas';

export interface CreateCampaignProps {
    flow: CampaignType;
    formSteps: {
        label: string;
    }[];
}

const CreateCampaignForm = ({ flow, formSteps }: CreateCampaignProps) => {
    const { step, next, previous } = useFormStep({ maxStep: formSteps.length });
    const router = useRouter();
    const { data: session } = useSession();
    const lastStep = formSteps.length - 1;
    const [isLaunching, setIsLaunching] = useState(false);

    const { data: userOrganisations, isLoading: isLoadingOrganisations } = useSearchOrganisations(
        // eslint-disable-next-line no-undefined
        session?.user?.id ? { owner: session.user.id } : undefined,
        { enabled: !!session?.user?.id }
    );

    const orgHash = userOrganisations?.orgs?.[0]?.org_hash;
    const { data: organisation, isLoading: isLoadingOrganisation } = useOrganisation(orgHash ?? '');

    const isLoadingAccountData = isLoadingOrganisations || isLoadingOrganisation;

    const createCampaignMutation = useCreateJobCampaign();
    const updateJobMutation = useUpdateJob();

    const currentStepSchema = useMemo(() => {
        if (flow === CAMPAIGN_TYPE.FEED) {
            return createFeedCampaignBasedOnSteps(step);
        }

        return createManualCampaignBasedOnSteps(step);
    }, [flow, step]);

    const onSubmit = async (
        formValues: CreateFeedCampaignForm | CreateManualCampaignForm,
        { setSubmitting, setTouched }: FormikHelpers<CreateFeedCampaignForm | CreateManualCampaignForm>
    ) => {
        if (step < lastStep) {
            next();
            setSubmitting(false);
            setTouched({});

            return;
        }

        if (flow === CAMPAIGN_TYPE.MANUAL) {
            setIsLaunching(true);

            try {
                const manualFormValues = formValues as CreateManualCampaignForm;
                const accountHash = organisation?.account_hash;

                if (!accountHash) {
                    notify({ type: 'error', message: 'Account information not loaded. Please try again.' });

                    return;
                }

                if (manualFormValues.selectedJobIds.length === 0) {
                    notify({ type: 'error', message: 'Please select at least one job.' });

                    return;
                }

                const startDate = new Date();
                const endDate = new Date();
                endDate.setFullYear(endDate.getFullYear() + 1);

                // Create campaign first
                const campaign = await createCampaignMutation.mutateAsync({
                    account_hash: accountHash,
                    name: manualFormValues.name,
                    type: 'manual',
                    state: 'inactive',
                    budget: {
                        type: manualFormValues.priceModel,
                        source: accountHash,
                        bid: manualFormValues.bid ? Number(manualFormValues.bid) : 0,
                        range_from: 0.0,
                        range_to: 0.0,
                        daily_cap: manualFormValues.dailyBudget ? Number(manualFormValues.dailyBudget) : 0,
                        target: Number(manualFormValues.totalBudget),
                    },
                    duration: {
                        start: startDate.toISOString().split('.')[0] + 'Z',
                        end: endDate.toISOString().split('.')[0] + 'Z',
                    },
                    boost: {
                        paid: 1.0,
                        performance: 1.0,
                    },
                    priority: 0,
                    apply_flow: '',
                    application_flow: '',
                    pacing_strategy: null,
                    feed_source: null,
                    auto_pause: false,
                    auto_pause_threshold: null,
                    filter_job_location: [],
                    filter_job_location_type: null,
                    filter_job_title: [],
                    filter_job_title_type: null,
                    filter_job_type: [],
                    filter_job_type_type: null,
                    filter_budget_type: null,
                });

                // Now link each selected job to this campaign + apply individual bid
                const jobUpdatePromises = manualFormValues.bidSettingsData.map(async (bidData) => {
                    const jobResponse = await fetch(`/api/job-ads/${bidData.job_hash}`, {
                        headers: {
                            Authorization: `Bearer ${session?.accessToken ?? ''}`,
                        },
                    });

                    if (!jobResponse.ok) {
                        throw new Error(`Failed to fetch job ${bidData.job_hash}`);
                    }

                    const existingJob = await jobResponse.json();

                    return updateJobMutation.mutateAsync({
                        jobHash: bidData.job_hash,
                        body: {
                            title: existingJob.title,
                            description: existingJob.description,
                            contract: existingJob.contract,
                            salary: existingJob.salary,
                            location: existingJob.location,
                            metadata: existingJob.metadata,

                            state: existingJob.state,

                            campaign_hash: campaign.hash,

                            // Update each job's bid based on form input
                            budget: {
                                type: manualFormValues.priceModel,
                                bid: Number(bidData.bidValue),
                            },

                            // Optional fields
                            ...(existingJob.apply_url && { apply_url: existingJob.apply_url }),
                            ...(existingJob.classification && { classification: existingJob.classification }),
                            ...(existingJob.company_name && { company_name: existingJob.company_name }),
                            ...(existingJob.contact && { contact: existingJob.contact }),
                            ...(existingJob.direct_apply && { direct_apply: existingJob.direct_apply }),
                            ...(existingJob.employer_name && { employer_name: existingJob.employer_name }),
                            ...(existingJob.external && { external: existingJob.external }),
                            ...(existingJob.logo && { logo: existingJob.logo }),
                            ...(existingJob.skills && { skills: existingJob.skills }),
                            ...(existingJob.start_date && { start_date: existingJob.start_date }),
                            ...(existingJob.tags && { tags: existingJob.tags }),
                        },
                    });
                });

                await Promise.all(jobUpdatePromises);

                notify({ type: 'success', message: 'Manual campaign created and jobs linked successfully!' });
                router.push(ROUTES.CAMPAIGNS.ROOT);
            } catch (error) {
                console.error('Manual campaign creation error:', error);
                notify({
                    type: 'error',
                    message: error instanceof Error ? error.message : 'Failed to create campaign or update jobs',
                });
            } finally {
                setIsLaunching(false);
                setSubmitting(false);
            }

            return;
        }

        console.log('Feed campaign submission not implemented', formValues);
        setSubmitting(false);
        notify({ type: 'success', message: 'Campaign created successfully!' });
    };

    return (
        <CampaignLayout>
            <Formik
                initialValues={flow === CAMPAIGN_TYPE.FEED ? feedInitialValues : manualInitialValues}
                validationSchema={currentStepSchema}
                onSubmit={onSubmit}
                validateOnMount
                validateOnChange
            >
                {({ dirty, isSubmitting, handleSubmit, values, touched, errors }) => {
                    const manualErrors = errors as FormikErrors<CreateManualCampaignForm>;
                    const manualTouched = touched as FormikTouched<CreateManualCampaignForm>;

                    const jobSelectionError =
                        manualTouched.selectedJobIds && typeof manualErrors.selectedJobIds === 'string'
                            ? manualErrors.selectedJobIds
                            : '';

                    const feedLabel =
                        feedOptions.find((option) => option.value === (values as CreateFeedCampaignForm).feed)?.label ||
                        '';

                    const jobCount =
                        flow === CAMPAIGN_TYPE.MANUAL
                            ? ((values as CreateManualCampaignForm).selectedJobIds.length ?? 0)
                            : 0;
                    const extraTitle =
                        flow === CAMPAIGN_TYPE.FEED ? `${feedLabel}` : `${jobCount} Job${jobCount !== 1 ? 's' : ''}`;

                    const totalBudgetText =
                        (values as CreateFeedCampaignForm).totalBudget > 0
                            ? `$${(values as CreateFeedCampaignForm).totalBudget} total`
                            : '$ -';

                    return (
                        <Form onSubmit={handleSubmit} className="mb-24">
                            <button
                                type="button"
                                onClick={() => {
                                    if (step > 0) {
                                        previous();
                                    } else {
                                        router.back();
                                    }
                                }}
                                disabled={isLaunching}
                            >
                                <Icon className="p-m absolute top-2 left-2" name="arrow_back" size="xxl" />
                            </button>

                            <div className="gap-s mb-s flex items-center">
                                <Chip size="sm">
                                    <Icon name={FLOW_MAP[flow].iconName} />
                                    {FLOW_MAP[flow].label}
                                </Chip>
                                {step > 0 && <span className="text-body-subtle">{values.name}</span>}
                                {step > 1 && <span className="text-body-subtle">|</span>}
                                {step > 1 && <span className="text-body-subtle">{extraTitle}</span>}
                            </div>

                            {step === 0 && <Step1 />}

                            {flow === CAMPAIGN_TYPE.FEED && (
                                <>
                                    {step === 1 && <FeedStep2 />}
                                    {/* TODO: costType (cpc/cpa) comes from selected feed, when connect with BE update this*/}
                                    {step === lastStep && <Step3 costType={PRICE_MODEL_VARIANTS.CPA} />}
                                </>
                            )}

                            {flow === CAMPAIGN_TYPE.MANUAL && (
                                <>
                                    {step === 1 && <ManualJobSelection />}
                                    {step === lastStep && <Step3 />}
                                </>
                            )}

                            <StickyFooter>
                                <div>
                                    <Stepper items={formSteps} currentStep={step + 1} />
                                </div>
                                <div className="gap-l flex items-center">
                                    {step === 1 && flow === CAMPAIGN_TYPE.FEED && (
                                        <SummaryInfo
                                            label={`Add ${(values as CreateFeedCampaignForm).feed} Jobs`}
                                            info={`to ${values.name}`}
                                        />
                                    )}

                                    {/* Summary Info for Manual flow */}
                                    {step === 1 && flow === CAMPAIGN_TYPE.MANUAL && (
                                        <SummaryInfo
                                            label={`Add ${jobCount} Job${jobCount !== 1 ? 's' : ''}`}
                                            info={`to ${values.name}`}
                                            errorMessage={jobSelectionError}
                                        />
                                    )}

                                    {step === 2 && (
                                        <SummaryInfo
                                            label={`${totalBudgetText}`}
                                            info={`will be allocated to ${(values as CreateFeedCampaignForm).name}`}
                                        />
                                    )}
                                    <SubmitButton
                                        formState={{
                                            isSubmitting: isSubmitting || isLaunching || isLoadingAccountData,
                                            dirty,
                                        }}
                                        onSubmit={handleSubmit}
                                        step={step}
                                        stepCount={lastStep}
                                        flow={flow}
                                    />
                                </div>
                            </StickyFooter>
                        </Form>
                    );
                }}
            </Formik>
        </CampaignLayout>
    );
};

export default CreateCampaignForm;

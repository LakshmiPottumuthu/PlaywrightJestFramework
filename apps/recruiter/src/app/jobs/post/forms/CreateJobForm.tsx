import React, { useTransition } from 'react';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

import { Button, Stepper, formatDisplayNumber } from '@cv-library/ui';
import dayjs from 'dayjs';
import { Form, Formik } from 'formik';

import { notify } from '@/_lib/notify';
import { ROUTES } from '@/constants/routes';
import { useFormStep } from '@/hooks/useFormStep';
import { CreateJobPostBody } from '@/services/_types/job-ads';
import { useCreateBasicJob, useCreateJobCampaign, usePublishJob } from '@/services/job-ads/job-ads.queries';
import { useCreateLedger, useRecordLedgerEntry } from '@/services/ledger/ledger.queries';
import { useSearchOrganisations, useUpdateOrganisation } from '@/services/organisations/organisations.queries';
import { toTitleCase } from '@/utils';
import { handleMutationError } from '@/utils/handleErrors';

import type { CreateJobForm as TCreateJobForm } from '../_types';
import { StickyFooter } from './_sections';
import createJobFormSchema from './schemas';
import Step1 from './steps/Step1';
import Step2 from './steps/Step2';

const initialValues: TCreateJobForm = {
    jobTitle: '',
    contractType: 'Permanent',
    jobReference: '',
    usState: '',
    townCityZIP: '',
    locationHash: '',
    // eslint-disable-next-line no-undefined
    minimum: undefined,
    // eslint-disable-next-line no-undefined
    maximum: undefined,
    salaryPeriod: 'annum',
    displaySalary: true,
    jobDescription: '',
    jobDescriptionWordCount: 0,
    contactName: '',
    budget: 0,
    plan: 'basic',
};

const FORM_STEPS = [
    {
        label: 'Create Job Post',
    },
    {
        label: 'Choose Plan',
    },
];

const CreateJobForm = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const { step, next, previous } = useFormStep({ maxStep: FORM_STEPS.length });

    const { data: session } = useSession();
    const { data: organisations } = useSearchOrganisations({ owner: session?.user.id });
    const org = organisations?.orgs?.[0];

    const createCampaign = useCreateJobCampaign();
    const createLedger = useCreateLedger();
    const recordLedgerEntry = useRecordLedgerEntry();
    const updateOrganisation = useUpdateOrganisation();
    const createBasicJob = useCreateBasicJob();
    const publishJob = usePublishJob();

    const onSubmit = async (formValues: TCreateJobForm) => {
        if (step === 0) return;

        const poster_hash = session?.user?.id;
        const accessToken = session?.accessToken;

        if (!poster_hash || !accessToken) {
            router.push(ROUTES.LOGIN);

            return;
        }
        const jobBody: CreateJobPostBody = {
            account_hash: org?.account_hash || '',
            poster_hash,
            title: toTitleCase(formValues.jobTitle),
            description: formValues.jobDescription,
            contract: formValues.contractType,
            salary: {
                period: formValues.salaryPeriod,
                currency: 'USD',
                min: +formValues.minimum!,
                max: +formValues.maximum!,
                displayed: formValues.displaySalary,
                // @ts-expect-error to bas BE validation whilst the BE change is in progress
                display: formValues.displaySalary, // remove once BE is updated
            },
            location: {
                hash: formValues.locationHash,
            },
            metadata: {
                created: new Date().toISOString(),
            },
        };

        try {
            if (formValues.plan === 'basic') {
                const job = await createBasicJob.mutateAsync(jobBody);
                // TODO: (M2) Organic jobs are temporarily draft-only while waiting for designs.
                // await publishJob.mutateAsync(job.hash);

                startTransition(() => {
                    router.push(ROUTES.JOBS.ID(job.hash));
                });
                notify({ message: 'Job successfully published', type: 'success' });
            }

            if (formValues.plan === 'boosted') {
                // BE throws validation error if milliseconds are included
                const start = dayjs().millisecond(0).toISOString().replace('.000Z', 'Z');
                const end = dayjs().add(7, 'day').millisecond(0).toISOString().replace('.000Z', 'Z');

                const campaign = await createCampaign.mutateAsync({
                    name: new Date().toString(),
                    priority: 1,
                    account_hash: org?.account_hash ?? '',
                    budget: {
                        type: 'cpa',
                        source: org?.account_hash,
                        bid: 10,
                        target: +formValues.budget,
                        range_from: 0,
                        range_to: 0,
                        daily_cap: 0,
                    },
                    apply_flow: 'onsite', // to be removed when BBE updated
                    application_flow: 'onsite',
                    boost: {
                        paid: 1,
                        performance: 1,
                    },
                    duration: { start, end },
                    state: 'active',
                    type: null,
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

                const job = await createBasicJob.mutateAsync({
                    ...jobBody,
                    // @ts-expect-error TBC
                    campaign_hash: campaign.hash,
                });

                let ledgerHash = org?.ledger_hash;
                if (!ledgerHash) {
                    const ledger = await createLedger.mutateAsync({
                        account_hash: org?.account_hash ?? '',
                        currency: 'USD',
                    });
                    ledgerHash = ledger.hash;

                    // Update the organization with the new ledger hash
                    await updateOrganisation.mutateAsync({
                        hash: org?.org_hash ?? '',
                        body: {
                            name: org?.name ?? '',
                            account_hash: org?.account_hash ?? '',
                            ledger_hash: ledgerHash,
                            contact:
                                org?.contact && org.contact.email && org.contact.phone
                                    ? { email: org.contact.email, phone: org.contact.phone }
                                    : null,
                        },
                    });
                }

                await recordLedgerEntry.mutateAsync({
                    ledgerHash: ledgerHash,
                    body: {
                        action: 'credit',
                        source: 'stripe',
                        amount: +formValues.budget,
                        actor: org?.account_hash ?? '',
                    },
                });

                await recordLedgerEntry.mutateAsync({
                    ledgerHash: ledgerHash,
                    body: {
                        action: 'reserve',
                        source: 'stripe',
                        amount: +formValues.budget,
                        actor: campaign.hash,
                    },
                });

                await publishJob.mutateAsync(job.hash ?? '');

                startTransition(() => {
                    router.push(ROUTES.JOBS.ID(job.hash ?? ''));
                });
                notify({ message: 'Job successfully published', type: 'success' });
            }
        } catch (error) {
            handleMutationError(error);
        }
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={createJobFormSchema}
            onSubmit={onSubmit}
            validateOnMount={true}
            validateOnChange={true}
        >
            {({ dirty, isSubmitting, handleSubmit, isValid, values, setFieldValue }) => (
                <Form onSubmit={handleSubmit} className="mb-32">
                    {step > 0 && (
                        <Button
                            icon="arrow_left_alt"
                            iconSize="lg"
                            variant="text"
                            onClick={(e) => {
                                e.preventDefault();
                                previous();
                                // due to validation we set back to form default basic after form navigation,
                                //  otherwise due to validation if boosted minimum is not met user will be stuck
                                setFieldValue('plan', 'basic');
                            }}
                        >
                            Back
                        </Button>
                    )}
                    {step === 0 && <Step1 />}
                    {step === 1 && <Step2 />}

                    <StickyFooter>
                        <span>
                            <Stepper items={FORM_STEPS} currentStep={step + 1} />
                        </span>
                        {step === 0 && (
                            <Button
                                className="w-full sm:w-auto!"
                                icon="arrow_right_alt"
                                iconSize="lg"
                                color="secondary"
                                type="submit"
                                disabled={isSubmitting || !dirty}
                                onClick={async () => {
                                    if (isValid) {
                                        next();
                                        // due to validation we set default boosted after form navigation,
                                        //  otherwise form is invalid as boosted plan has to have min budget
                                        setFieldValue('plan', 'boosted');
                                    }
                                }}
                            >
                                Continue to Job Performance
                            </Button>
                        )}
                        {step === 1 && (
                            <div className="flex gap-4">
                                {values.plan === 'boosted' && (
                                    <>
                                        <div className="text-right">
                                            <h4 className="text-action-primary font-semibold">{`Budget ${formatDisplayNumber(
                                                {
                                                    value: `${values.budget}`,
                                                    groupSeparator: ',',
                                                    decimalSeparator: '.',
                                                    prefix: '$',
                                                }
                                            )}`}</h4>
                                        </div>

                                        <Button
                                            className="w-full sm:w-auto!"
                                            icon="rocket_launch"
                                            iconSize="lg"
                                            type="submit"
                                            disabled={isSubmitting || isPending}
                                        >
                                            Post a Boosted Job
                                        </Button>
                                    </>
                                )}
                                {values.plan === 'basic' && (
                                    <>
                                        <div className="text-right">
                                            <h4 className="text-action-primary font-semibold">Need candidates?</h4>
                                            <p className="textsize-body-xs text-body-subtle">
                                                You can boost this job later if needed
                                            </p>
                                        </div>
                                        <Button
                                            className="w-full sm:w-auto!"
                                            icon="check_circle"
                                            iconSize="lg"
                                            type="submit"
                                            disabled={isSubmitting || isPending}
                                        >
                                            Post a Basic Job
                                        </Button>
                                    </>
                                )}
                            </div>
                        )}
                    </StickyFooter>
                </Form>
            )}
        </Formik>
    );
};

export default CreateJobForm;

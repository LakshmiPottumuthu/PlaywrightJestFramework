'use client';

import React, { useCallback, useState } from 'react';

import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { Button, Stepper } from '@cv-library/ui';
import { FormikHelpers } from 'formik';
import * as Yup from 'yup';

import { useAuthStoreSessionPersist } from '@/_store/auth/authStore';
import { containerClasses, formStyles } from '@/app/_shared/constants/formStyles';
import { ROUTES } from '@/constants/routes';
import { useRegister } from '@/services/auth/auth.queries';
import { useCreateOrganisation } from '@/services/organisations/organisations.queries';
import { handleMutationError } from '@/utils/handleErrors';
import { validateFullName } from '@/utils/validationSchemas';

import { JOB_REFERENCE_TYPES, REGISTER_STEPS } from '../_constants';
import {
    BusinessDetailsValidationSchemaT,
    FormValuesI,
    JobReferenceType,
    PersonalDetailsValidationSchemaT,
} from '../_types';
import BusinessDetailsPage from './BusinessDetailsPage';
import PersonalDetailsPage from './PersonalDetailsPage';

const MAX_NAME_LENGTH = 100;

const personaDetailsSchema: Yup.ObjectSchema<PersonalDetailsValidationSchemaT> = Yup.object({
    firstName: Yup.string()
        .trim()
        .required('First name is required')
        .max(MAX_NAME_LENGTH, `First name cannot exceed ${MAX_NAME_LENGTH} characters`)
        .test('alpha-only', 'First name must contain only letters', validateFullName),
    lastName: Yup.string()
        .trim()
        .required('Last name is required')
        .max(MAX_NAME_LENGTH, `Last name cannot exceed ${MAX_NAME_LENGTH} characters`)
        .test('alpha-only', 'Last name must contain only letters', validateFullName),
});

const businessDetailsSchema: Yup.ObjectSchema<BusinessDetailsValidationSchemaT> = Yup.object({
    jobReferenceOption: Yup.mixed<JobReferenceType>()
        .oneOf(JOB_REFERENCE_TYPES, 'Job Reference must be selected')
        .required(),
    displayName: Yup.string().required('This field is required'),
});

export const formSchemas: Record<
    number,
    Yup.ObjectSchema<PersonalDetailsValidationSchemaT> | Yup.ObjectSchema<BusinessDetailsValidationSchemaT>
> = {
    1: personaDetailsSchema,
    2: businessDetailsSchema,
};

const initialValues: FormValuesI = {
    firstName: '',
    lastName: '',
    displayName: '',
    jobReferenceOption: 'business',
} as FormValuesI;

const RegisterPage2Steps = () => {
    const router = useRouter();
    const { update } = useSession();
    const registerMutation = useRegister();
    const createOrganisationMutation = useCreateOrganisation();

    const [step, setStep] = useState(REGISTER_STEPS.STEP_1);
    const [formData, setFormData] = useState<FormValuesI>(initialValues);
    const { userCredentials, _hasHydrated } = useAuthStoreSessionPersist();
    const { email, password } = userCredentials ?? {};

    const stepChangeHandler = (s: number) => {
        setStep(s);
    };

    const onSubmitRegisterFormHandler = useCallback(
        async (values: FormValuesI, formikHelpers: FormikHelpers<FormValuesI>) => {
            try {
                if (email && password && _hasHydrated) {
                    const payload = {
                        ...values,
                        email: email,
                        password: password,
                    };

                    await registerMutation.mutateAsync(payload);

                    // After signIn completes, fetch the fresh session
                    const updatedSession = await update();

                    // Create an organisation
                    if (values.displayName && updatedSession?.user?.id) {
                        try {
                            await createOrganisationMutation.mutateAsync({
                                name: values.displayName,
                                owner_user_hash: updatedSession.user.id,
                                contact: {
                                    phone: '',
                                },
                            });
                        } catch (orgError) {
                            console.error('Failed to create organisation:', orgError);
                        }
                    }

                    // clean user Credentials from register step
                    useAuthStoreSessionPersist.persist.clearStorage();

                    router.push(ROUTES.JOBS.ROOT);
                }
            } catch (error) {
                handleMutationError(error);
            } finally {
                formikHelpers.setSubmitting(false);
            }
        },
        [_hasHydrated, email, password, registerMutation, createOrganisationMutation, router, update]
    );

    const handleStepSubmit = useCallback((values: FormValuesI) => {
        stepChangeHandler(REGISTER_STEPS.STEP_2);
        setFormData(values);
    }, []);

    return (
        <>
            <div>
                <Button
                    type="button"
                    variant="text"
                    color="primary"
                    iconSize="lg"
                    size="md"
                    icon="chevron_backward"
                    className="gap-xs absolute top-2 left-2 flex items-center self-start"
                    onClick={() => {
                        if (step === REGISTER_STEPS.STEP_2) {
                            stepChangeHandler(REGISTER_STEPS.STEP_1);
                        } else {
                            router.back();
                        }
                    }}
                >
                    Back
                </Button>

                <Image
                    src={'/images/RL_logo_blue.svg'}
                    alt={'register-side-image'}
                    width={240}
                    height={44}
                    priority
                    className="h-[30px] w-40 md:hidden"
                />
            </div>
            <div className={containerClasses}>
                <div className={formStyles.formContainer}>
                    <Image
                        src={'/images/RL_logo_blue.svg'}
                        alt={'register-side-image'}
                        width={240}
                        height={44}
                        priority
                        className="max-2xl:h-[30px] max-2xl:w-40 max-md:hidden"
                    />

                    {/* FORMS */}
                    <div className="gap-xl flex shrink-0 grow basis-0 flex-col items-center justify-center max-md:w-[452px] max-sm:w-[328px] max-sm:max-w-2xl md:w-full">
                        <div className="gap-s flex w-full flex-row items-center justify-start">
                            <span className="textsize-display-s text-heading font-semibold">
                                {'Create a new account'}
                            </span>
                        </div>
                        {step === REGISTER_STEPS.STEP_1 && (
                            <PersonalDetailsPage
                                validationSchema={formSchemas[step]}
                                initialValues={formData}
                                onSubmit={handleStepSubmit}
                            />
                        )}
                        {step === REGISTER_STEPS.STEP_2 && (
                            <BusinessDetailsPage
                                onGoBackHandler={() => {
                                    stepChangeHandler(REGISTER_STEPS.STEP_1);
                                }}
                                initialValues={formData}
                                onSubmit={onSubmitRegisterFormHandler}
                                validationSchema={formSchemas[step]}
                            />
                        )}
                    </div>

                    <div className="flex w-full justify-center">
                        <Stepper
                            items={[
                                {
                                    label: 'You',
                                },
                                {
                                    label: 'Your business',
                                },
                            ]}
                            currentStep={step}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

RegisterPage2Steps.displayName = 'RegisterPage2Steps';

export default RegisterPage2Steps;

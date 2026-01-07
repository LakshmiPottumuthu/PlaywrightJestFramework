import * as yup from 'yup';

import contractTypes from '@/constants/contractTypes';
import paymentPlans from '@/constants/paymentPlans';
import salaryPeriods from '@/constants/salaryPeriods';
import US_STATES from '@/constants/usStates';
import { validateNoSpecialChars } from '@/utils';

import type { ApplicationDetails, CreateJobForm, Description, JobDetails, Location, Pay, Plan } from '../_types';

const DESCRIPTION_MAX_WORD_COUNT = 200;

const jobDetailsSchema: yup.ObjectSchema<JobDetails> = yup.object({
    jobTitle: yup
        .string()
        .required('Please provide a job title')
        .test('omit-special-characters', 'Job Title must contain only letters', validateNoSpecialChars)
        .max(70),
    contractType: yup.mixed<JobDetails['contractType']>().oneOf(contractTypes).required(),
    jobReference: yup.string().optional(),
});

const locationSchema: yup.ObjectSchema<Location> = yup.object({
    usState: yup.string().oneOf(US_STATES).required('Please select a state from the list'),
    townCityZIP: yup.string().required('Please enter or select a city, town, or ZIP code'),
    locationHash: yup.string().required(),
});

const paySchema: yup.ObjectSchema<Pay> = yup.object({
    minimum: yup.number().required('Please provide a minimum pay').min(0),
    maximum: yup
        .number()
        .required('Please provide a maximum pay')
        .min(yup.ref('minimum'), 'Maximum must be greater than minimum')
        .max(999999.99, 'Maximum must be less than 999999.99'),
    salaryPeriod: yup.mixed<Pay['salaryPeriod']>().oneOf(salaryPeriods).required(),
    displaySalary: yup.boolean().required(),
});

const descriptionSchema: yup.ObjectSchema<Description> = yup.object({
    jobDescription: yup.string().required('Please provide a job description'),
    jobDescriptionWordCount: yup
        .number()
        .required()
        .min(DESCRIPTION_MAX_WORD_COUNT, `Must be at least ${DESCRIPTION_MAX_WORD_COUNT} words`),
});

const applicationDetailsSchema: yup.ObjectSchema<ApplicationDetails> = yup.object({
    contactName: yup.string().optional(),
});

const planSchema: yup.ObjectSchema<Plan> = yup.object({
    plan: yup.mixed<Plan['plan']>().oneOf(paymentPlans).required(),
    budget: yup
        .number()
        .required()
        .when('plan', {
            is: 'boosted',
            then: (schema) => schema.min(50, 'Minimum total budget: $50.00 for boosted plan'),
        }),
});

const createJobFormSchema: yup.ObjectSchema<CreateJobForm> = jobDetailsSchema
    .concat(locationSchema)
    .concat(paySchema)
    .concat(descriptionSchema)
    .concat(planSchema)
    .concat(applicationDetailsSchema);

export default createJobFormSchema;
export { applicationDetailsSchema, createJobFormSchema, descriptionSchema };

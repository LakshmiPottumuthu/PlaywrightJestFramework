import * as Yup from 'yup';

import { validateEmail } from '@/utils';

export const validationSchema = Yup.object({
    email: Yup.string()
        .email('Please enter a valid email address.')
        .test('email-domain-format', 'Please enter a valid email domain (e.g. user@company.com)', validateEmail)
        .required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export const emailSchema = Yup.object({
    email: validationSchema.fields.email as Yup.StringSchema<string>,
});

export const LOGIN_STEPS = {
    STEP_1: 1,
    STEP_2: 2,
};

export const INIT_FORGOT_PASSWORD_SECONDS = 60;

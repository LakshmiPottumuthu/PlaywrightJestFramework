import * as Yup from 'yup';

import { ErrorMessages } from './constants';
import { ResetPasswordFormValues } from './types';

export const formSchema: Yup.ObjectSchema<ResetPasswordFormValues> = Yup.object({
    currentPassword: Yup.string()
        .required(ErrorMessages.CURRENT_PASSWORD_REQUIRED)
        .min(6, ErrorMessages.PASSWORD_MIN_LENGTH),
    newPassword: Yup.string().required(ErrorMessages.NEW_PASSWORD_REQUIRED).min(6, ErrorMessages.PASSWORD_MIN_LENGTH),
    confirmPassword: Yup.string()
        .required(ErrorMessages.CONFIRM_PASSWORD_REQUIRED)
        .min(6, ErrorMessages.PASSWORD_MIN_LENGTH)
        .oneOf([Yup.ref('newPassword')], ErrorMessages.PASSWORDS_MUST_MATCH),
});

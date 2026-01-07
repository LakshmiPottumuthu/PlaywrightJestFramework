import * as Yup from 'yup';

export const verificationSchema = Yup.object({
    companyName: Yup.string().required('Company name is required'),
    companyPhoneNumber: Yup.string().test(
        'is-valid-phone',
        'Please enter a complete, valid phone number',
        function (value) {
            const { companyPhoneNumberFormatted } = this.parent;

            if (!value) {
                return true;
            }

            return !!companyPhoneNumberFormatted;
        }
    ),
    companyPhoneNumberFormatted: Yup.string().optional(),

    companyWebsite: Yup.string().when('noWebsite', {
        is: false,
        then: (schema) => schema.url('Please enter a valid URL (e.g. https://www.company.com)'),
        otherwise: (schema) => schema.notRequired(),
    }),

    noWebsite: Yup.boolean(),
    addressLine1: Yup.string().optional(),
    addressLine2: Yup.string().optional(),
    city: Yup.string().optional(),
    state: Yup.string().optional(),
    zipCode: Yup.string().optional(),
});

export interface BusinessVerificationFormValues {
    companyName: string;
    companyPhoneNumber?: string;
    companyPhoneNumberFormatted?: string;
    companyWebsite?: string;
    noWebsite?: boolean;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    zipCode?: string;
}

export type BusinessVerificationStep = 'form' | 'thank-you';

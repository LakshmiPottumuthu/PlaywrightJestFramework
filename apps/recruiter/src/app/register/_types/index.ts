export type JobReferenceType = 'business' | 'individual';

export interface FormValuesI {
    firstName: string;
    lastName: string;
    jobReferenceOption: JobReferenceType;
    displayName: string;
}

export type PersonalDetailsValidationSchemaT = Pick<FormValuesI, 'firstName' | 'lastName'>;
export type BusinessDetailsValidationSchemaT = Pick<FormValuesI, 'displayName' | 'jobReferenceOption'>;

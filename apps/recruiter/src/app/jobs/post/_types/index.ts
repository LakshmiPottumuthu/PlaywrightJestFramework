import contractTypes from '@/constants/contractTypes';
import salaryPeriods from '@/constants/salaryPeriods';

export type JobDetails = {
    jobTitle: string;
    contractType: (typeof contractTypes)[number];
    jobReference?: string;
};

export type Location = {
    usState: string;
    townCityZIP: string;
    locationHash: string;
};

export type Pay = {
    minimum?: number;
    maximum?: number;
    salaryPeriod: (typeof salaryPeriods)[number];
    displaySalary: boolean;
};

export type Description = {
    jobDescription: string;
    jobDescriptionWordCount: number;
};

export type ApplicationDetails = {
    contactName?: string;
};

export type Plan = {
    plan: 'basic' | 'boosted';
    budget: number;
};

export type CreateJobForm = JobDetails & Location & Pay & Description & ApplicationDetails & Plan;

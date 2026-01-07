import { type FullApplication } from '@/services/job-applications/job-applications.service';

export type JobStatus = 'Active' | 'Paused' | 'Expired';

export interface Job {
    title: string;
    status: JobStatus;
    stats: {
        views: number;
        applications: number;
        clickThroughRate: number;
        cpa: number;
        budget: {
            total: number;
            remaining: number;
        };
    };
    details: {
        location: string;
        roleLocation: string;
        contractType: string;
        salaryRange: string;
        salaryBenefits: string | null;
        payFrequency: string;
    };
    postingDetails: {
        datePosted: string;
        expiryDate: string;
        postingType: string;
        conversionModel: string;
        jobRef: string;
        contactName: string;
    };
    description: string[];
}

// TODO: update types according to BE response
export interface ApplicantFooterDetails {
    applicantPhoneNumber: string;
    applicantEmailAddress: string;
    pdfLink: string;
}

export type ApplicantWithIndex = {
    index: number;
} & FullApplication;

import { CreateJobPostBody } from '@/services/_types/job-ads';

const contractTypes: CreateJobPostBody['contract'][] = ['Permanent', 'Contract', 'Temporary', 'Part Time'] as const;

export default contractTypes;

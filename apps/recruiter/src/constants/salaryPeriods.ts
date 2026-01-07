import { CreateJobPostBody } from '@/services/_types/job-ads';

const salaryPeriods: CreateJobPostBody['salary']['period'][] = ['hour', 'day', 'week', 'month', 'annum'] as const;

export default salaryPeriods;

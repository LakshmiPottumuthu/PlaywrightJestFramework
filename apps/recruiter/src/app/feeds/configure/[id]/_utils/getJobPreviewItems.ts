import { FEED_FIELDS, FEED_FIELDS_LOCATION, FEED_FIELDS_SALARY } from '../../_constants';
import { FeedFieldMatches, JobSample, PreviewItem } from '../_types';

const SEPARATOR = ' | ';

const getLocationDisplay = (values: FeedFieldMatches, sampleJob: JobSample) =>
    FEED_FIELDS_LOCATION.map((field) => sampleJob[values[field]] || '')
        .filter(Boolean)
        .join(SEPARATOR);

const getSalaryDisplay = (values: FeedFieldMatches, sampleJob: JobSample) => {
    const salaryValues = FEED_FIELDS_SALARY.map((field) => sampleJob[values[field]] || '').filter(Boolean);

    if (!salaryValues.length) return sampleJob[values?.salary] || '';

    const [min, max, currency, period, displayed] = salaryValues;
    const salaryRange = min && max ? `$${min} - $${max}` : min ? `$${min}` : max ? `$${max}` : '';
    const salaryParts = [salaryRange, currency, period, displayed].filter(Boolean);

    return salaryParts.join(SEPARATOR);
};

export function getJobPreviewItems(values: FeedFieldMatches, sampleJob: JobSample): PreviewItem[] {
    const location = getLocationDisplay(values, sampleJob);
    const salary = getSalaryDisplay(values, sampleJob);

    const previewItems = Object.keys(values)
        .filter((field) => !FEED_FIELDS_LOCATION.includes(field) && !FEED_FIELDS_SALARY.includes(field))
        .map((field) => {
            const label = FEED_FIELDS.find((f) => f.name === field)?.label || field;
            const icon = FEED_FIELDS.find((f) => f.name === field)?.icon || '';

            if (field === 'location') {
                return { label, value: location || '', icon };
            }
            if (field === 'salary') {
                return { label, value: salary || '', icon };
            }

            return { label, value: sampleJob[values[field]]?.trim() ?? '', icon };
        });

    return previewItems;
}

import { JobData } from '@/services/job-ads/job-ads.service';

const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
});

const currencyFormatterWithCents = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export function formatSalaryValue(value: number | string | undefined | null) {
    if (typeof value === 'undefined' || value === null || value === '') return null;
    const num = typeof value === 'number' ? value : Number(value);
    if (Number.isNaN(num)) return null;

    return currencyFormatter.format(num);
}

export function formatBudgetValue(value: number | string | undefined | null) {
    if (typeof value === 'undefined' || value === null || value === '') return null;
    const num = typeof value === 'number' ? value : Number(value);
    if (Number.isNaN(num)) return null;

    return currencyFormatterWithCents.format(num);
}

export function formatPayFrequency(period?: string | null) {
    if (!period) return 'N/A';
    const p = String(period).trim().toLowerCase();
    const map: Record<string, string> = {
        annum: 'Yearly',
        month: 'Monthly',
        week: 'Weekly',
        day: 'Daily',
        hour: 'Hourly',
    };

    return (
        map[p] ?? // fallback: capitalize first letter
        p.charAt(0).toUpperCase() + p.slice(1)
    );
}

export function formatSalaryRange(sal?: JobData['salary']) {
    if (!sal) return 'N/A';
    const min = formatSalaryValue(sal.min);
    const max = formatSalaryValue(sal.max);

    if (min && max) {
        if (min === max) return min;

        return `${min} - ${max}`;
    }
    if (min) return `${min} +`;
    if (max) return `${max}`;

    return 'N/A';
}

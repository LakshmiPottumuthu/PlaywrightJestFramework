export function getJobTypeColor(type: string): 'success' | 'neutral' {
    switch (type) {
        case 'Boosted':
            return 'success';
        default:
            return 'neutral';
    }
}

export function getJobTypeIcon(type: string): string {
    switch (type) {
        case 'Boosted':
            return 'rocket_launch';
        default:
            return 'layers';
    }
}

export function getJobStatusColor(status: string): 'success' | 'warning' | 'neutral' {
    switch (status) {
        case 'Active':
            return 'success';
        case 'Paused':
            return 'warning';
        case 'Expired':
            return 'neutral';
        default:
            return 'neutral';
    }
}

export function getJobType(campaignBudgetType?: string): 'Basic' | 'Boosted' {
    return campaignBudgetType === 'organic' ? 'Basic' : 'Boosted';
}

export function formatJobLocation(city?: string | null, state?: string | null): string {
    const cleanedState = state?.replace(/^US-/, '') ?? '';

    if (city && cleanedState) {
        return `${city}, ${cleanedState}`;
    }

    return cleanedState || city || '';
}

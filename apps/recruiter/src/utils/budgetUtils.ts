export interface BudgetThreshold {
    color: string;
    barBgClass?: string;
    iconName: string;
}

export function getBudgetThreshold(remainingPercentage: number): BudgetThreshold {
    if (remainingPercentage >= 75) {
        return {
            color: 'text-error',
            barBgClass: 'bg-error-darker',
            iconName: 'warning',
        };
    }

    if (remainingPercentage >= 50) {
        return {
            color: 'text-warning',
            barBgClass: 'bg-warning-darker',
            iconName: 'warning',
        };
    }

    return {
        color: 'text-success',
        barBgClass: 'bg-success-darker',
        iconName: 'thumb_up',
    };
}

export function calculateRemainingBudgetPercentage(budgetLimit: number, budgetUsed: number): number {
    if (budgetLimit <= 0) return 0;
    const remainingBudget = budgetLimit - budgetUsed;

    return Math.max(0, (remainingBudget / budgetLimit) * 100);
}

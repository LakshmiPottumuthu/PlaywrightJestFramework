'use client';

import { useRouter } from 'next/navigation';

import { Button, Card, Icon } from '@cv-library/ui';

import { JobDetailsData } from '@/services/job-details/job-details.service';
import { calculateRemainingBudgetPercentage, formatBudgetValue, getBudgetThreshold } from '@/utils';

interface JobDetailsHeaderProps {
    jobData: JobDetailsData;
}

interface JobDetailHeaderCardProps {
    hasAccent?: boolean;
    accentColor?: 'blue' | 'green';
    className?: string;
    icon: string;
    cardValue: string;
    cardLabel: string;
    rightIcon?: string;
    rightIconColor?: string;
    onClick?: () => void;
    clickable?: boolean;
}

function JobDetailHeaderCard({
    hasAccent = false,
    accentColor = 'blue',
    className,
    icon,
    cardValue,
    cardLabel,
    rightIcon,
    rightIconColor,
    onClick,
    clickable = false,
}: JobDetailHeaderCardProps) {
    const getAccentClasses = () => {
        if (!hasAccent) return 'border-[#EEEEEE]';

        const colorClasses = {
            blue: 'border-s-[#014694]',
            green: 'border-s-[#16a34a]',
        };

        return `border-[#EEEEEE] ${colorClasses[accentColor]} border-s-4`;
    };

    return (
        <Card
            variant="outlined"
            className={`${getAccentClasses()} ${className || ''} ${clickable ? 'cursor-pointer transition-colors hover:bg-gray-50' : ''}`}
            onClick={onClick}
        >
            <div className="flex flex-row items-start">
                <Icon name={icon} size="xl" color="text-[#A6A6A6]" />
                <div className="ms-auto flex items-center gap-2 text-right">
                    <div>
                        <div className="text-2xl font-semibold">{cardValue}</div>
                        <div className="text-body-subtle mt-1 text-xs">{cardLabel}</div>
                    </div>
                    {rightIcon && (
                        <Icon name={rightIcon} size="xxl" style={{ color: rightIconColor }} className="ml-2" />
                    )}
                </div>
            </div>
        </Card>
    );
}

export default function JobDetailsHeader({ jobData }: JobDetailsHeaderProps) {
    const router = useRouter();
    const { totalApplications, cpa, budgetLimit, budgetUsed, job } = jobData;

    const isBasicJob = job.campaign?.budget?.type === 'organic';
    const hasApplicants = totalApplications > 0;

    const handleViewApplicants = () => {
        if (hasApplicants) {
            router.push(`/jobs/${job.hash}/applicants`);
        }
    };

    const cpaDisplay = cpa ? formatBudgetValue(cpa) || '$0.00' : 'N/A';
    const remainingBudget = budgetLimit - budgetUsed;
    const remainingBudgetDisplay = remainingBudget > 0 ? formatBudgetValue(remainingBudget) || '$0.00' : '$0.00';

    const remainingPercentage = calculateRemainingBudgetPercentage(budgetLimit, budgetUsed);
    const budgetThreshold = getBudgetThreshold(remainingPercentage);

    return (
        <>
            {hasApplicants && (
                <Button variant="outline" onClick={handleViewApplicants} className="mb-6">
                    <Icon name="groups" fill={1} size="lg" className="me-2" />
                    View Applicants ({totalApplications})
                </Button>
            )}
            <div className={`grid grid-cols-4 gap-6`}>
                <JobDetailHeaderCard
                    hasAccent
                    icon="person_add"
                    cardLabel="Applicants"
                    cardValue={totalApplications.toString()}
                    clickable={hasApplicants}
                    // eslint-disable-next-line no-undefined
                    onClick={hasApplicants ? handleViewApplicants : undefined}
                />
                {!isBasicJob && (
                    <>
                        <JobDetailHeaderCard
                            hasAccent
                            icon="ads_click"
                            cardLabel="Cost per Application"
                            cardValue={cpaDisplay}
                        />
                        <JobDetailHeaderCard
                            hasAccent
                            icon="attach_money"
                            rightIcon={budgetThreshold.iconName}
                            rightIconColor={budgetThreshold.color}
                            cardLabel="Remaining Budget"
                            cardValue={remainingBudgetDisplay}
                        />
                    </>
                )}
            </div>
        </>
    );
}

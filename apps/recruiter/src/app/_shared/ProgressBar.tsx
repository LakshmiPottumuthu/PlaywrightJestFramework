import { CurrencyType } from '@cv-library/ui';

import { cn } from '@/_lib/utils';
import { getCurrency } from '@/utils';

interface ProgressBarProps {
    barClassName?: string;
    className?: string;
    currency?: CurrencyType;
    disabled?: boolean;
    max: number;
    value: number;
}

const ERROR_MIN_PERCENTAGE = 90;
const WARNING_MIN_PERCENTAGE = 75;

const getProgressColor = (percentage: number) => {
    if (percentage >= ERROR_MIN_PERCENTAGE) return { bg: 'bg-error-darker', text: 'text-error' };
    if (percentage >= WARNING_MIN_PERCENTAGE) return { bg: 'bg-warning-darker', text: 'text-warning' };

    return { bg: 'bg-success-darker', text: 'text-success' };
};

const ProgressBar = ({ barClassName, className, currency, disabled, max, value }: ProgressBarProps) => {
    const percentage = max > 0 ? (value / max) * 100 : 0;
    const currencySymbol = currency ? getCurrency(currency).symbol : null;

    return (
        <div className={cn('min-w-[10rem]', disabled && 'opacity-60', className)}>
            <div className="gap-xxs mb-xxs flex justify-between">
                <span
                    className={cn(
                        'textsize-body-m font-semibold',
                        disabled ? 'text-body-subtle' : getProgressColor(percentage).text
                    )}
                >
                    {currencySymbol}
                    {value}
                </span>
                <span className="textsize-body-s text-body-subtle">
                    {currencySymbol}
                    {max}
                </span>
            </div>
            <div className={cn('h-2 w-full overflow-hidden rounded-full bg-gray-100', barClassName)}>
                {!disabled && (
                    <div
                        className={cn('h-full', getProgressColor(percentage).bg)}
                        style={{ width: `${percentage}%` }}
                    />
                )}
            </div>
        </div>
    );
};

ProgressBar.displayName = 'ProgressBar';

export default ProgressBar;

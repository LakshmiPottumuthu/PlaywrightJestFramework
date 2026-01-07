import { type ChangeEventHandler, type PropsWithChildren, useRef } from 'react';

import { Card, Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

interface RadioButtonProps {
    checked?: boolean;
}

export const RadioButton = ({ checked }: RadioButtonProps) => {
    const iconWrapperClasses = cn(
        'absolute inset-0 flex items-center justify-center transition-opacity duration-150',
        checked ? 'opacity-100' : 'opacity-0'
    );

    const classicHoverWrapperClasses = cn(
        'inline-flex items-center justify-center rounded-full transition-colors duration-150',
        'w-9 h-9',
        'hover:bg-gray-100'
    );

    return (
        <span className={classicHoverWrapperClasses}>
            <span
                className={cn(
                    'relative box-border flex shrink-0 items-center justify-center rounded-sm border transition-colors',
                    'border-primary-blue bg-transparent',
                    'rounded-full',
                    'h-5 w-5',
                    !checked && 'border-action-secondary bg-transparent'
                )}
            >
                <span className={iconWrapperClasses}>
                    <span className={cn('bg-primary-default block rounded-full', 'h-3 w-3')} />
                </span>
            </span>
        </span>
    );
};

export const OptionCardHeading = ({
    htmlFor,
    icon,
    className,
    children,
}: PropsWithChildren<{ htmlFor: string; icon: string; className?: string }>) => (
    <label htmlFor={htmlFor}>
        <h2 className={cn('textsize-heading-l leading-body-l gap-xs flex items-center font-semibold', className)}>
            <Icon name={icon} size="xl" />
            {children}
        </h2>
    </label>
);

export const OptionCard = ({
    children,
    className,
    checked,
    ...props
}: PropsWithChildren<{
    id: string;
    checked?: boolean;
    disabled?: boolean;
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
    className?: string;
}>) => {
    const inputRef = useRef<HTMLInputElement | null>(null);

    return (
        <Card
            className={cn(
                'gap-xl p-xl border-primary relative flex h-fit max-w-[404px] flex-col border-s',
                checked && 'border-primary-blue bg-accents-blueberry-50 text-body',
                className
            )}
            role="radio"
            onClick={() => {
                inputRef.current?.click();
            }}
        >
            <div className="absolute top-(--spacing-l) right-(--spacing-l)">
                <input ref={inputRef} className="sr-only" type="radio" {...props} />
                <RadioButton checked={checked} />
            </div>
            {children}
        </Card>
    );
};

export default OptionCard;

import { cn } from '@/_lib/utils';

interface TwoColumnLayoutProps {
    className?: string;
    isContentCentered?: boolean;
    isRightColMobileHidden?: boolean;
    leftColClassName?: string;
    leftContent: React.ReactNode;
    rightColClassName?: string;
    rightContent: React.ReactNode;
}

export default function TwoColumnsLayout({
    className,
    isContentCentered,
    isRightColMobileHidden = true,
    leftColClassName,
    leftContent,
    rightColClassName,
    rightContent,
}: TwoColumnLayoutProps) {
    return (
        <div className="h-full w-full overflow-auto">
            <div
                className={cn(
                    'px-l py-xxl mx-auto flex w-full max-w-350 gap-[6%] lg:px-24! xl:py-20!',
                    isContentCentered && 'lg:items-center',
                    className
                )}
            >
                <div className={cn('flex-1', leftColClassName)}>{leftContent}</div>
                <div className={cn('flex-1', isRightColMobileHidden && 'max-lg:hidden', rightColClassName)}>
                    {rightContent}
                </div>
            </div>
        </div>
    );
}

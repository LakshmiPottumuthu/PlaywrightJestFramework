import { Icon } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

interface CampaignsPriorityArrowProps {
    disabled?: boolean;
    onClick?: VoidFunction;
    variant: 'up' | 'down';
}

export default function CampaignsPriorityArrow({ disabled, onClick, variant }: CampaignsPriorityArrowProps) {
    const isDown = variant === 'down';

    return (
        <div className="group relative">
            <button
                className={cn(disabled ? 'opacity-30' : 'h-6 w-6 cursor-pointer rounded-full hover:bg-gray-200')}
                disabled={disabled}
                onClick={onClick}
                type="button"
            >
                <Icon name={isDown ? 'arrow_downward' : 'arrow_upward'} size="xl" />
            </button>
            {!disabled && (
                <div
                    className={cn(
                        'mb-xs px-s py-xxs textsize-body-xs pointer-events-none absolute right-[-1rem] bottom-full z-10 transform rounded-xs border border-gray-300 whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100',
                        'text-on-action bg-surface-primary'
                    )}
                >
                    {isDown ? 'Move this campaign down' : 'Move this campaign up'}
                </div>
            )}
        </div>
    );
}

'use client';

import { IconProps, Notification, NotificationSize } from '@cv-library/ui';
import toast from 'react-hot-toast';

import { cn } from './utils';

export type NotifyParams = {
    message: string;
    type?: 'success' | 'error' | 'info' | 'warning';
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
    duration?: number;
    title?: {
        label?: string | undefined;
        icon?: IconProps | undefined;
    };
    size?: NotificationSize;
};

export function notify({
    title,
    message,
    size,
    type = 'info',
    position = 'top-center',
    duration = 4000, // 4 seconds default
}: NotifyParams) {
    toast.custom(
        (t) => (
            <div
                className={cn(
                    'transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
                    t.visible ? 'translate-y-0 scale-100 opacity-100' : '-translate-y-2 scale-95 opacity-0'
                )}
            >
                <Notification
                    className="rounded-[10px]"
                    title={title}
                    message={message}
                    variant={type}
                    onClose={() => toast.dismiss(t.id)}
                    size={size}
                />
            </div>
        ),
        {
            duration,
            position,
        }
    );
}

import { Icon, formatRelativeDate } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

interface PostedDateProps {
    date: string | Date;
    disabled?: boolean;
    className?: string;
}

const PostedDate = ({ date, disabled, className }: PostedDateProps) => (
    <div className={cn('gap-xs textsize-body-m flex min-w-28 items-center', disabled && 'opacity-60', className)}>
        <Icon name="calendar_today" size="lg" className="text-body-subtle" />
        {formatRelativeDate(date)}
    </div>
);

export default PostedDate;

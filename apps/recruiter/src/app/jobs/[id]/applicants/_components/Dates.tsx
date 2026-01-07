'use client';

import React from 'react';

import { Icon } from '@cv-library/ui';

interface DatesProps {
    appliedAt: string;
    updatedAt?: string;
}

function formatDateString(dateString: string): string | null {
    const date = new Date(dateString);

    // Check if it's a valid date
    if (isNaN(date.getTime())) {
        return 'N/A'; // invalid date
    }

    // Format it as "Month day, year"
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

const styles = {
    row: 'flex flex-row gap-s items-center leading-3-xs',
    position: 'absolute top-[24px] right-[24px]',
    container: 'gap-m text-body-subtle textsize-body-s font-body-primary flex w-full flex-col items-end justify-end ',
};

const Dates: React.FC<DatesProps> = ({ appliedAt, updatedAt }) => (
    <div className={styles.position}>
        <div className={styles.container}>
            <div className={styles.row}>
                <span>Applied {formatDateString(appliedAt)}</span> <Icon name={'calendar_today'} />
            </div>
            {updatedAt && (
                <div className={styles.row}>
                    <span>Profile Updated {formatDateString(updatedAt)}</span> <Icon name={'person_edit'} />
                </div>
            )}
        </div>
    </div>
);

export default Dates;

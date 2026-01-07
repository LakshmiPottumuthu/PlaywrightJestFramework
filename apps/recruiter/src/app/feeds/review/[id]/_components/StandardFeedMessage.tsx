'use client';

import { useState } from 'react';

import Notification from '@cv-library/ui/components/Notification';

const StandardFeedMessage = () => {
    const [isOpen, setIsOpen] = useState(true);

    const handleClose = () => setIsOpen(false);

    return (
        isOpen && (
            <Notification
                className="p-m mb-l m-auto max-w-[560px] lg:-mt-15"
                variant="success"
                size="lg"
                message="We've recognised your feed format — you're good to go."
                onClose={handleClose}
            />
        )
    );
};

StandardFeedMessage.displayName = 'StandardFeedMessage';

export default StandardFeedMessage;

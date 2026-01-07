import React from 'react';

import { REDIRECT_SUPPORT_URL } from '@/constants/envConstants';

const SmallPrint = () => (
    <p>
        <strong>Please note:</strong> We monitor all jobs posted on Resume-Library.com on an ongoing basis. Jobs that
        are found to breach our {/* eslint-disable-next-line react/jsx-no-target-blank */}
        <a href={`${REDIRECT_SUPPORT_URL}/terms`} target="_blank" className="text-link underline">
            Terms & Conditions
        </a>{' '}
        or are considered fraudulent in any way will be instantly removed. We will not hesitate to take further action,
        which includes reporting illegal activity and making any discrepancies public.
    </p>
);

export default SmallPrint;

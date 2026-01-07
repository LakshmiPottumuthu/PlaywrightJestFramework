import React from 'react';

import Image from 'next/image';

import { Icon } from '@cv-library/ui';

const HeaderContent = () => (
    <div className="bg-accents-blueberry-50 py-xl gap-3-xl flex justify-center">
        <Image
            src="/images/onboarding-flow-business-verification.svg"
            alt="onboarding-flow-business-verification"
            width={400}
            height={400}
            priority
            className="hidden object-contain min-[1366px]:h-44 min-[1366px]:w-44 sm:!block sm:h-40 sm:w-40 md:h-[240px] md:w-[300px] lg:h-[240px] lg:w-[300px]"
        />
        <div className="gap-l textsize-body-m flex flex-col justify-center">
            <div className="gap-l text-action-primary flex items-center font-semibold">
                <Icon name="clinical_notes" size="xxl" />
                <p>Tell us about your business</p>
            </div>
            <div className="gap-l flex items-center">
                <Icon name="support_agent" size="xxl" />
                <p>We’ll give you a call to confirm your identity.</p>
            </div>
            <div className="gap-l flex items-center">
                <Icon name="campaign" size="xxl" />
                <p>Post jobs and start hiring!</p>
            </div>
        </div>
    </div>
);

export default HeaderContent;

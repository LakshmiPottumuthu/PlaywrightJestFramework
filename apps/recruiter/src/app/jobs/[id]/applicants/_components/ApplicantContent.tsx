'use client';

import React from 'react';

import { Divider } from '@cv-library/ui';

import { cn } from '@/_lib/utils';

import { ApplicantWithIndex } from '../../_types';
import { CoverLetter, Dates, Footer, Location, ProfileIntro, TechChipsContainer } from './index';

interface ApplicantContentProps {
    selectedApplicant: ApplicantWithIndex;
    hideFooter?: boolean;
    className?: string;
}

const ApplicantContent: React.FC<ApplicantContentProps> = ({ selectedApplicant, hideFooter = false, className }) => (
    <div className={cn('p-l gap-xl relative flex flex-1! flex-col items-center justify-center', className)}>
        <Dates
            appliedAt={selectedApplicant['application.created_at']}
            updatedAt={selectedApplicant['application.updated_at']}
        />
        <main className="gap-m md:gap-xxl mb-20 flex w-full flex-1 flex-col items-center md:mb-30">
            <div className='className="gap-m md:gap-xxl py-3-xl lg:max-w-5xl" flex flex-1 flex-col items-center max-lg:w-full!'>
                <ProfileIntro applicant={selectedApplicant} />
                <TechChipsContainer technologies={selectedApplicant['candidate.key_skills'] || []} />
                <Divider />
                <Location
                    location={{
                        city: selectedApplicant['candidate.location.city'],
                        county: selectedApplicant['candidate.location.county'],
                        state: selectedApplicant['candidate.location.state'],
                        latitude: selectedApplicant['candidate.location.point.lat'],
                        longitude: selectedApplicant['candidate.location.point.lon'],
                    }}
                    hasDrivingLicense={selectedApplicant['candidate.flag.drivers_license']}
                    isWillingToRelocate={selectedApplicant['candidate.flag.willing_to_relocate']}
                />
            </div>
            <div className="gap-m md:gap-xxl flex w-full max-w-255 flex-1 flex-col items-center">
                <Divider />
                <CoverLetter coverLetter={selectedApplicant['candidate.cover_letter']} />
            </div>
        </main>
        {!hideFooter && <Footer />}
    </div>
);

ApplicantContent.displayName = 'ApplicantContent';

export default ApplicantContent;

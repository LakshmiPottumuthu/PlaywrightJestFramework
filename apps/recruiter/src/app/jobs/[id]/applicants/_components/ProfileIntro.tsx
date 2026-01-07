'use client';

import React from 'react';

import { Avatar } from '@cv-library/ui';

import { ApplicantWithIndex } from '../../_types';

interface ProfileIntroProps {
    applicant: ApplicantWithIndex;
}

const ProfileIntro: React.FC<ProfileIntroProps> = ({ applicant }) => {
    const fullName = `${applicant['candidate.first_name']} ${applicant['candidate.last_name']}`;

    return (
        <div className="gap-m mb-m text-body flex flex-col items-center">
            <Avatar name={fullName} colorIndex={applicant.index} />
            <div className="gap-xs flex flex-col items-center">
                <h2 className="max-md:text-size-display-m! md:textsize-display-l font-display-primary">{fullName}</h2>
                {applicant['candidate.latest_job_title'] && (
                    <span className="textsize-body-l font-body-secondary">
                        {applicant['candidate.latest_job_title']}
                    </span>
                )}
            </div>
        </div>
    );
};

export default ProfileIntro;

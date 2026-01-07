import { Divider } from '@cv-library/ui';

import { Hero, SmallPrint } from '../../_components';
import {
    ApplicationDetailsSection,
    DetailedDescriptionSection,
    JobDetailsSection,
    LocationSection,
    PaySection,
} from '../_sections';
import { BODY_STYLES, DIVIDER_STYLES, HEADING_STYLES } from './styles';

export const Step1 = () => (
    <>
        <Hero image={{ src: '/images/create_job_post_1.svg' }}>
            <h1 className={HEADING_STYLES}>Create Job Post</h1>
            <p className={BODY_STYLES}>
                Enter your job details below to build a post that attracts the right candidates.
            </p>
        </Hero>
        <Divider className={DIVIDER_STYLES} />
        <JobDetailsSection />
        <Divider className={DIVIDER_STYLES} />
        <LocationSection />
        <Divider className={DIVIDER_STYLES} />
        <PaySection />
        <Divider className={DIVIDER_STYLES} />
        <DetailedDescriptionSection />
        <Divider className={DIVIDER_STYLES} />
        <ApplicationDetailsSection />
        <Divider className={DIVIDER_STYLES} />
        <SmallPrint />
    </>
);

export default Step1;

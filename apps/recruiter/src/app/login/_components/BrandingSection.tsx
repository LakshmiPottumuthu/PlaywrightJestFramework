'use client';

import Image from 'next/image';

import { cn } from '@/_lib/utils';

// update inner to match tablets/mobile
const styles = {
    container: cn(
        ' min-[1366px]:h-full min-[1366px]:basis-1/2 min-[1366px]:overflow-hidden shadow-[4px_0px_8px_rgba(0,0,0,0.10)] bg-accents-blueberry-50 relative flex flex-1 lg:items-center lg:justify-center! self-stretch max-lg:flex-col!'
    ),
    inner: cn(
        'min-[1366px]:items-start min-[1366px]:text-left max-lg:flex-row lg:gap-3-xl gap-xl flex lg:max-w-md lg:flex-col! max-sm:flex-col! items-center max-lg:self-stretch max-lg:py-[120px] max-sm:pt-[100px] max-sm:pb-[64px] max-lg:mx-auto max-lg:max-w-2xl max-md:max-w-xl'
    ),
    illustrationWrapper: cn('min-[1366px]:!justify-start flex w-full'),
    illustrationImage: cn(
        'max-2xl:h-[200px]! max-2xl:w-[200px]! !h-[250px] !w-[250px] object-contain max-md:w-[160px]! max-md:h-[160px]!'
    ),
    heroContent: cn('min-[1366px]:!text-start gap-xxl flex flex-col max-lg:flex-[1_0_0] '),
    headingWrapper: cn(
        '2xl:text-[43px]! font-display leading-3-xl textsize-display-l max-md:text-[30px]! max-md:textsize-display-m max-sm:text-[26px]!'
    ),
    headingPrimary: cn('text-heading font-semibold'),
    headingAccent: cn('text-resume-blue font-semibold'),
    subtext: cn('2xl:text-[18px]! font-regular leading-s textsize-body-m text-body max-sm:hidden'),
    logoWrapper: cn('min-[1366px]:!justify-start lg:flex max-lg:hidden w-full'),
    logoWrapperTablet: cn('lg:hidden max-lg:flex! max-lg:justify-start! max-lg:pt-[18px] max-lg:pl-[20px]'),
    logoImage: cn('2xl:h-[40px]! 2xl:w-[240px]! h-[35px] w-[190px] max-md:w-[160px]! max-md:h-[30px]!'),
};

export default function BrandingSection() {
    return (
        <div className={styles.container}>
            {/* Logo on tablets*/}
            <div className={styles.logoWrapperTablet}>
                <Image
                    src="/images/RL_logo_blue.svg"
                    alt="ResumeLibrary Logo"
                    width={240}
                    height={40}
                    priority
                    className={styles.logoImage}
                />
            </div>
            <div className={styles.inner}>
                {/* Illustration */}
                <div className="flex max-lg:items-center lg:w-full lg:justify-start">
                    <Image
                        src="/images/login_side_image.svg"
                        alt="Sign-in Illustration"
                        width={250}
                        height={250}
                        priority
                        className={styles.illustrationImage}
                    />
                </div>

                {/* Hero Content */}
                <div className={styles.heroContent}>
                    <div className="md:gap-xl gap-l flex flex-col">
                        <div className={styles.headingWrapper}>
                            <h1 className={styles.headingPrimary}>Hire Great People.</h1>
                            <h1 className={styles.headingAccent}>
                                Pay Only for{' '}
                                <span className="relative inline-block">
                                    Results
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 200 15"
                                        className="pointer-events-none absolute bottom-[0.1em] left-0 h-[0.4em] w-full"
                                        preserveAspectRatio="none"
                                    >
                                        <path
                                            d="M5 10 Q100 15 195 10"
                                            stroke="red"
                                            strokeWidth="3"
                                            fill="none"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </span>
                                .
                            </h1>
                        </div>

                        <p className={styles.subtext}>
                            The simplest way for small businesses to post jobs and find quality candidates. No
                            contracts, no recruiters, no hassle.
                        </p>
                    </div>

                    {/* Logo */}
                    <div className={styles.logoWrapper}>
                        <Image
                            src="/images/RL_logo_blue.svg"
                            alt="ResumeLibrary Logo"
                            width={240}
                            height={40}
                            priority
                            className={styles.logoImage}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

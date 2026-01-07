import Image from 'next/image';

import TwoColumnsLayout from '@/app/_shared/TwoColumnsLayout';

import AddFeedForm from './_components/AddFeedForm';

const LeftContent = () => (
    <>
        <h1 className="textsize-display-m font-heading font-semibold">
            <span className="textsize-heading-s text-resume-blue space mb-s block">Add New Feed</span>
            <span className="font-display leading-m">First, provide the feed URL...</span>
        </h1>
        <p className="mt-l textsize-body-m text-body">
            Enter the public XML feed URL where your job listings are hosted. This is usually provided by your ATS or
            feed management provider.
        </p>
        <p className="mt-s textsize-body-m text-body-subtle">Example: https://yourdomain.com/jobfeed.xml</p>
        <AddFeedForm />
    </>
);

const RightContent = () => (
    <Image
        src="/images/feeds/feed-add.svg"
        alt=""
        width={320}
        height={320}
        priority
        className="h-auto w-full object-contain"
    />
);

const AddFeedPage = () => (
    <TwoColumnsLayout
        rightColClassName="max-w-[35%] xl:max-w-[46%]"
        leftContent={<LeftContent />}
        rightContent={<RightContent />}
    />
);

export default AddFeedPage;

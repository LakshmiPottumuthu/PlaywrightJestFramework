import { Icon } from '@cv-library/ui/components/Icon';

import { cn } from '@/_lib/utils';
import SingleColumnsLayout from '@/app/_shared/SingleColumnsLayout';
import { SubNavTop } from '@/app/feeds/_components/SubNavTop';
import { ROUTES } from '@/constants/routes';

import { FEED_FORMAT } from '../../_constants';
import FeedSummary from './_components/FeedSummary';
import ReviewFeedForm from './_components/ReviewFeedForm';
import StandardFeedMessage from './_components/StandardFeedMessage';

const ReviewFeedPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    // FIXME: Update with actual logic to get feed type, using random so QA can test both flows
    const feedFormat = Math.random() < 0.5 ? FEED_FORMAT.CUSTOM : FEED_FORMAT.STANDARD;
    const isStandardFeed = feedFormat === FEED_FORMAT.STANDARD;
    const backPath = isStandardFeed ? ROUTES.FEEDS.ADD : ROUTES.FEEDS.CONFIGURE(id);

    return (
        <div className="flex w-full flex-1 flex-col overflow-y-auto max-[1200px]:px-5">
            <SubNavTop backPath={backPath} backCta="Review Feed" />
            <SingleColumnsLayout className="pb-20">
                {isStandardFeed && <StandardFeedMessage />}
                <h1
                    className={cn(
                        'textsize-heading-l font-heading gap-m mb-s lg:mb-xl flex items-center font-semibold',
                        isStandardFeed && 'lg:mt-xl'
                    )}
                >
                    <Icon size="xxl" name="quick_reference_all" weight={600} /> Review Feed
                </h1>
                <p className="textsize-body-m text-body">
                    Please review the details of your feed and set a name for it before we make it available to use in
                    campaigns.
                </p>
                <ReviewFeedForm feedFormat={feedFormat}>
                    <FeedSummary isStandardFeed={isStandardFeed} numMappedFields={isStandardFeed ? 0 : 12} />
                </ReviewFeedForm>
            </SingleColumnsLayout>
        </div>
    );
};

export default ReviewFeedPage;

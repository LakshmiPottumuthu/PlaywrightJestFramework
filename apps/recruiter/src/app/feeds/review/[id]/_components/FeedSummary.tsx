import Link from 'next/link';

import Card from '@cv-library/ui/components/Card';

import { ROUTES } from '@/constants/routes';

interface FeedSummaryProps {
    isStandardFeed?: boolean;
    numMappedFields?: number;
}

const FeedSummary = ({ isStandardFeed, numMappedFields }: FeedSummaryProps) => {
    // FIXME: Should be replaced with actual feed URL
    const feedUrl = 'http://www.w3schools.com/xml/plant_catalog.xml';
    const xmlFormat = isStandardFeed ? 'Standard XML' : `Custom XML (${numMappedFields} fields successfully mapped)`;

    return (
        <Card variant="outlined" padding="lg" className="border-primary gap-l flex w-full flex-col">
            <h2 className="font-heading font-semibold">Configuration Summary</h2>
            <dl className="gap-l flex flex-col">
                <div>
                    <dt className="text-body-subtle textsize-body-s font-body-secondary">Source URL</dt>
                    <dd className="text-body textsize-body-m mt-3-xs wrap-break-word">{feedUrl}</dd>
                </div>
                <div>
                    <dt className="text-body-subtle textsize-body-s font-body-secondary">XML Format</dt>
                    <dd className="text-body textsize-body-m mt-3-xs">
                        {xmlFormat}
                        {!isStandardFeed && (
                            <Link
                                href={ROUTES.FEEDS.CONFIGURE(1)}
                                className="text-action-primary textsize-body-s font-body-secondary font-open-sans hover:text-resume-blue focus-within:text-resume-blue sm:ml-m focus-within:underline hover:underline max-sm:mt-1 max-sm:block"
                            >
                                Edit
                            </Link>
                        )}
                    </dd>
                </div>
            </dl>
        </Card>
    );
};

FeedSummary.displayName = 'FeedSummary';

export default FeedSummary;

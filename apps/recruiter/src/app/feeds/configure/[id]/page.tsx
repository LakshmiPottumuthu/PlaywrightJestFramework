import { SubNavTop } from '@/app/feeds/_components/SubNavTop';
import { ROUTES } from '@/constants/routes';

import { ConfigureSteps } from '../../_components/LayoutStepper';
import { ConfigureFeedClient } from './_components/ConfigureFeedClient';
import { getFeedData, getMatchedFields } from './_utils/getFeedData';

const ConfigureFeedPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const feedJson = await getFeedData(id);

    const { keys = [], jobs = [] } = feedJson ?? {};
    const matches = getMatchedFields(keys);

    return (
        <div className="flex w-full flex-1 flex-col overflow-y-auto max-[1200px]:px-5">
            <SubNavTop backPath={ROUTES.FEEDS.ADD} backCta="Configure Feed">
                <ConfigureSteps position="top" />
            </SubNavTop>
            <ConfigureFeedClient feedFields={keys} feedJson={jobs} id={id} matches={matches} />
        </div>
    );
};

export default ConfigureFeedPage;

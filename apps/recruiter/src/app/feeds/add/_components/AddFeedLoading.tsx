import { Spinner } from '@cv-library/ui/components/Spinner';

import { LOADING_COPY } from '../_constants';
import { LoadingState } from '../_types';

type AddFeedLoadingProps = {
    loadingState: LoadingState;
};

const AddFeedLoading = ({ loadingState }: AddFeedLoadingProps) => {
    if (!loadingState || loadingState === 'idle') {
        return null;
    }

    return (
        <div className="p-m fixed top-0 left-0 z-10 flex h-full w-full flex-col items-center justify-center bg-white/90 text-center">
            <Spinner aria-label="Loading..." name="progress_activity" size="lg" weight={600} className="mb-xl" />
            <p className="text-heading textsize-heading-m font-semibold">{LOADING_COPY[loadingState].title}</p>
            <p className="mt-s text-body textsize-body-l text-heading">{LOADING_COPY[loadingState].description}</p>
        </div>
    );
};

AddFeedLoading.displayName = 'AddFeedLoading';

export default AddFeedLoading;

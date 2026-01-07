import * as Yup from 'yup';

import { ReviewFeedFormValues } from '../_types';

export const REVIEW_FEED_INITIAL_VALUES: ReviewFeedFormValues = {
    feedName: '',
};

export const reviewFeedSchema = Yup.object({
    feedName: Yup.string().required('Provide a display name for this feed to continue'),
});

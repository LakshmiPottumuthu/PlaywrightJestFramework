import { components } from '@/types/feeds-openapi';

export type FeedIncoming = components['schemas']['FeedIncoming'];
export type FeedOutgoing = components['schemas']['FeedOutgoing'];
export type FeedIdentifier = components['schemas']['FeedIdentifier'];
export type FeedCommon = components['schemas']['FeedCommon'];
export type FeedSource = components['schemas']['FeedSource'];
export type FeedFilters = components['schemas']['Filters'];
export type FeedMapping = components['schemas']['Mapping'];
export type FeedSchedule = components['schemas']['Schedule'];
export type FeedState = components['schemas']['State'];
export type EvaluationResult = components['schemas']['EvaluationResult'];
export type FileEvaluationResult = components['schemas']['FileEvaluationResult'];

export type CreateFeedRequest = components['requestBodies']['CreateFeedRequest']['content']['application/json'];
export type UpdateFeedRequest = components['requestBodies']['UpdateFeedRequest']['content']['application/json'];

export type FeedResponse = components['responses']['FeedResponse']['content']['application/json'];
export type FeedListResponse = components['responses']['FeedListResponse']['content']['application/json'];
export type EvaluationResultResponse =
    components['responses']['EvaluationResultResponse']['content']['application/json'];
export type FileEvaluationResponse = components['responses']['FileEvaluationResponse']['content']['application/json'];

export const FEED_STATES = ['draft', 'published'] as const;
export type FeedStatus = (typeof FEED_STATES)[number];

export const FEED_DIRECTIONS = ['import', 'export'] as const;
export type FeedDirection = (typeof FEED_DIRECTIONS)[number];

export type FeedConfig = FeedIncoming | FeedOutgoing;

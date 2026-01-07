import {
    CreateFeedRequest,
    EvaluationResult,
    FeedListResponse,
    FeedResponse,
    FeedStatus,
    FileEvaluationResult,
    UpdateFeedRequest,
} from '../_types/feeds';
import { call, callVoid } from '../http';
import { getFeedsApi } from './feeds.client';

export async function listFeeds(
    params: { account?: string; state?: FeedStatus } = {},
    accessToken: string
): Promise<FeedListResponse> {
    const api = getFeedsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET('/feeds', {
            params: { query: { ...params } },
            headers,
        })
    );
}

export async function getFeedByHash(feed_hash: string, accessToken: string): Promise<FeedResponse> {
    const api = getFeedsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET('/feeds/{feed_hash}', {
            params: { path: { feed_hash } },
            headers,
        })
    );
}

export async function createFeed(body: CreateFeedRequest, accessToken: string): Promise<FeedResponse> {
    const api = getFeedsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.POST('/feeds', {
            body,
            headers,
        })
    );
}

export async function updateFeed(
    feed_hash: string,
    body: UpdateFeedRequest,
    accessToken: string
): Promise<FeedResponse> {
    const api = getFeedsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.PUT('/feeds/{feed_hash}', {
            params: { path: { feed_hash } },
            body,
            headers,
        })
    );
}

export async function deleteFeed(feed_hash: string, accessToken: string): Promise<void> {
    const api = getFeedsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return callVoid(
        api.DELETE('/feeds/{feed_hash}', {
            params: { path: { feed_hash } },
            headers,
        })
    );
}

export async function evaluateFeed(feed_hash: string, accessToken: string): Promise<EvaluationResult> {
    const api = getFeedsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.GET('/feeds/{feed_hash}/evaluate', {
            params: { path: { feed_hash } },
            headers,
        })
    );
}

export async function evaluateFeedFile(
    body: { url: string; root_path: string },
    accessToken: string
): Promise<FileEvaluationResult> {
    const api = getFeedsApi();
    // eslint-disable-next-line no-undefined
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

    return call(
        api.POST('/file/evaluate', {
            body,
            headers,
        })
    );
}

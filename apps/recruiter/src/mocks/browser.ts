import { setupWorker } from 'msw/browser';

import { handlers } from './handlers';

// This worker will intercept fetch/XHR in the browser
export const worker = setupWorker(...handlers);

// Configure the worker to exclude PostHog requests
worker.events.on('request:start', ({ request }) => {
    // Let PostHog requests pass through without interception
    if (
        request.url.includes('/ingest') ||
        request.url.includes('posthog.com') ||
        request.url.includes('i.posthog.com')
    ) {
        return;
    }
});

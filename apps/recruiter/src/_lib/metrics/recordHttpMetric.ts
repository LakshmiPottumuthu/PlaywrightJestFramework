import { HttpRequestMetrics } from './_types';
import { metrics } from './server-metrics';

export function recordHttpMetric({ duration, method, serviceName, status, url }: HttpRequestMetrics) {
    try {
        metrics.recordHttpRequest({ duration, method, serviceName, status, url });
    } catch (error) {
        console.warn('Failed to record HTTP metric', error);
    }
}

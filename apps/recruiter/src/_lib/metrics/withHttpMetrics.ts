import { isApiError } from '../utils';
import { recordHttpMetric } from './recordHttpMetric';

export async function withHttpMetrics<T>(
    p: () => Promise<T>,
    metrics: {
        method: string;
        serviceName: string;
        url: string;
    }
): Promise<T> {
    const start = performance.now();
    let status = 200;

    try {
        const result = await p();

        return result;
    } catch (error) {
        status = isApiError(error) ? error?.status : 500;

        throw error;
    } finally {
        const duration = performance.now() - start;

        recordHttpMetric({
            duration,
            method: metrics.method,
            serviceName: metrics.serviceName,
            status,
            url: metrics.url,
        });
    }
}

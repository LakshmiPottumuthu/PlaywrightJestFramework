import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-http';
import { Resource } from '@opentelemetry/resources';
import { MeterProvider, PeriodicExportingMetricReader } from '@opentelemetry/sdk-metrics';
import {
    ATTR_SERVICE_NAME,
    ATTR_SERVICE_VERSION,
    METRIC_HTTP_CLIENT_REQUEST_DURATION,
} from '@opentelemetry/semantic-conventions';

import { API_STATUSES } from '@/constants/apiStatuses';

import { HttpRequestMetrics } from './_types';

const resource = new Resource({
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    [ATTR_SERVICE_NAME]: process.env.OTEL_SERVICE_NAME || 'nextjs-app',
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    [ATTR_SERVICE_VERSION]: process.env.npm_package_version || 'unknown',
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    'deployment.environment': process.env.NODE_ENV,
});

const metricsExporter = new OTLPMetricExporter({
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://localhost:4318/v1/metrics',
});

const meterProvider = new MeterProvider({ resource });

meterProvider.addMetricReader(
    new PeriodicExportingMetricReader({
        exporter: metricsExporter,
        exportIntervalMillis: 60000, // export every 60 seconds
    })
);

const meter = meterProvider.getMeter('otel-meter');

class Metrics {
    private httpRequestCounter;
    private httpErrorCounter;
    private httpDuration;

    constructor() {
        this.httpRequestCounter = meter.createCounter('http.client.request.count', {
            description: 'Total number of HTTP requests executed',
        });

        this.httpErrorCounter = meter.createCounter('http.client.error.count', {
            description: 'Total number of failed HTTP requests executed',
        });

        this.httpDuration = meter.createHistogram(METRIC_HTTP_CLIENT_REQUEST_DURATION, {
            description: 'Duration of HTTP requests',
            unit: 'ms',
        });
    }

    recordHttpRequest({ duration, method, serviceName, status, url }: HttpRequestMetrics) {
        const attributes = {
            endpoint: url,
            http_method: method,
            http_status_code: status,
            service_name: serviceName,
        };

        this.httpRequestCounter.add(1, attributes);
        this.httpDuration.record(duration, attributes);

        if (status >= API_STATUSES.BAD_REQUEST) {
            this.httpErrorCounter.add(1, attributes);
        }
    }
}

export const metrics = new Metrics();

export const cleanupMetrics = async () => {
    await meterProvider.shutdown();
};

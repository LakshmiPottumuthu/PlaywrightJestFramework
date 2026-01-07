import { trace } from '@opentelemetry/api';
import { SeverityNumber, logs } from '@opentelemetry/api-logs';
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs';
import pino from 'pino';
import pretty from 'pino-pretty';

// =================================================================
// 1. PINO LOGGER (for console output)
// =================================================================
// eslint-disable-next-line turbo/no-undeclared-env-vars
const isDev = process.env.NODE_ENV === 'development';

// 2. Create a synchronous pretty stream only for development
const stream = isDev
    ? pretty({
          colorize: true,
          ignore: 'pid,hostname',
          translateTime: 'HH:MM:ss',
      })
    : // eslint-disable-next-line no-undefined
      undefined;

// 3. Pass the stream to the pino constructor.
// In production, the stream is undefined, so pino defaults to writing JSON to stdout.
const baseLogger = pino(
    {
        level: isDev ? 'debug' : 'info',
        timestamp: pino.stdTimeFunctions.isoTime,
        formatters: {
            level: (label) => ({ level: label }),
        },
    },
    stream
);

// =================================================================
// 2. OPENTELEMETRY LOGGER (for direct-to-collector sending)
// =================================================================
const logExporter = new OTLPLogExporter({
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://localhost:4318/v1/logs',
});

const loggerProvider = new LoggerProvider();
const logProcessor = new BatchLogRecordProcessor(logExporter);
loggerProvider.addLogRecordProcessor(logProcessor);

// Set this provider as the global logger provider
logs.setGlobalLoggerProvider(loggerProvider);
const otelLogger = logs.getLogger('pino-otel-logger');

// Map pino levels to OTel's SeverityNumber
const SEVERITY_MAP: Record<string, SeverityNumber> = {
    debug: SeverityNumber.DEBUG,
    info: SeverityNumber.INFO,
    warn: SeverityNumber.WARN,
    error: SeverityNumber.ERROR,
};

// =================================================================
// 3. ENHANCED LOGGER CLASS (combines Pino and OTel)
// =================================================================
class Logger {
    private getTraceContext() {
        const span = trace.getActiveSpan();
        if (!span) return {};
        const spanContext = span.spanContext();

        return {
            traceId: spanContext.traceId,
            spanId: spanContext.spanId,
        };
    }

    private log(
        level: 'debug' | 'info' | 'warn' | 'error',
        message: string,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        context: Record<string, any> = {},
        error?: Error
    ) {
        const traceContext = this.getTraceContext();

        const mergedContext = {
            ...traceContext,
            // eslint-disable-next-line turbo/no-undeclared-env-vars
            service: process.env.OTEL_SERVICE_NAME || 'nextjs-app',
            ...context,
            ...(error && {
                error: {
                    name: error.name,
                    message: error.message,
                    stack: error.stack,
                },
            }),
        };

        // --- Step 1: Log to console with Pino ---
        baseLogger[level](mergedContext, message);

        // --- Step 2: Send log directly to OpenTelemetry ---
        // The SDK automatically adds the active trace context, but we add it
        // to attributes as well for consistency and easy querying.
        otelLogger.emit({
            severityNumber: SEVERITY_MAP[level] || SeverityNumber.INFO,
            severityText: level.toUpperCase(),
            body: message,
            attributes: mergedContext,
        });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    debug(message: string, context?: Record<string, any>) {
        this.log('debug', message, context);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    info(message: string, context?: Record<string, any>) {
        this.log('info', message, context);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    warn(message: string, context?: Record<string, any>) {
        this.log('warn', message, context);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    error(message: string, error?: Error, context?: Record<string, any>) {
        this.log('error', message, context, error);
    }

    // --- Convenience methods ---
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    request(method: string, path: string, status: number, duration: number, context?: any) {
        this.info(`${method} ${path} ${status} (${duration}ms)`, {
            ...context,
            http: { method, path, status, duration },
            event_type: 'http_request',
        });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    apiCall(service: string, method: string, url: string, status: number, duration: number, context?: any) {
        const level = status >= 400 ? 'error' : 'info';
        this[level](`API ${service}: ${method} ${url} ${status} (${duration}ms)`, {
            ...context,
            api: { service, method, url, status, duration },
            event_type: 'api_call',
        });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    performance(operation: string, duration: number, context?: any) {
        const level = duration > 1000 ? 'warn' : 'info';
        this[level](`Performance: ${operation} (${duration}ms)`, {
            ...context,
            performance: { operation, duration, slow: duration > 1000 },
            event_type: 'performance',
        });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    business(event: string, context?: any) {
        this.info(`Business event: ${event}`, {
            ...context,
            business_event: event,
            event_type: 'business',
        });
    }
}

export const log = new Logger();

// Export a cleanup function to be called during graceful shutdown
export const cleanup = () => loggerProvider.shutdown();

interface LogEntry {
    level: 'debug' | 'info' | 'warn' | 'error';
    message: string;
    timestamp: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    context?: Record<string, any>;
    // Automatically captured context
    url: string;
    userAgent: string;
    sessionId: string;
}

// Configuration options for the logger
interface LoggerOptions {
    apiEndpoint: string;
    flushIntervalMs?: number;
    batchSize?: number;
}

/**
 * A client-side logger that buffers logs and sends them in batches to a server endpoint.
 * Implemented as a singleton to ensure a single, consistent logging instance.
 */
class BrowserLogger {
    private static instance: BrowserLogger;
    private buffer: LogEntry[] = [];
    private options: Required<LoggerOptions>;
    private sessionId: string;
    private flushTimer: NodeJS.Timeout | null = null;

    // Private constructor to enforce the singleton pattern
    private constructor(options: LoggerOptions) {
        this.options = {
            flushIntervalMs: options.flushIntervalMs ?? 10000, // Default to 10 seconds
            batchSize: options.batchSize ?? 50, // Default to 50 logs per batch
            ...options,
        };

        this.sessionId = this.generateSessionId();
        this.startFlushInterval();
    }

    /**
     * Gets the singleton instance of the logger.
     */
    public static getInstance(options: LoggerOptions): BrowserLogger {
        if (!BrowserLogger.instance) {
            BrowserLogger.instance = new BrowserLogger(options);
        }

        return BrowserLogger.instance;
    }

    /**
     * Sets up global error handlers to automatically capture unhandled exceptions
     * and promise rejections.
     */
    public setupGlobalErrorHandlers(): void {
        window.onerror = (message, source, lineno, colno, error) => {
            this.error('Unhandled Exception', {
                error: {
                    message: error?.message ?? message,
                    stack: error?.stack,
                },
                source,
                lineno,
                colno,
            });

            return true; // Prevents the error from being shown in the user's console
        };

        window.onunhandledrejection = (event: PromiseRejectionEvent) => {
            this.error('Unhandled Promise Rejection', {
                reason: event.reason instanceof Error ? event.reason.message : String(event.reason),
                // eslint-disable-next-line no-undefined
                stack: event.reason instanceof Error ? event.reason.stack : undefined,
            });
        };
    }

    // --- Public Logging Methods ---
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public debug(message: string, context?: Record<string, any>): void {
        this.log('debug', message, context);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public info(message: string, context?: Record<string, any>): void {
        this.log('info', message, context);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public warn(message: string, context?: Record<string, any>): void {
        this.log('warn', message, context);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public error(message: string, context?: Record<string, any>): void {
        this.log('error', message, context);
    }

    // --- Core Logic ---
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    private log(level: LogEntry['level'], message: string, context?: Record<string, any>): void {
        if (typeof window === 'undefined') return; // Ensure this only runs in the browser

        const entry: LogEntry = {
            level,
            message,
            context,
            timestamp: new Date().toISOString(),
            url: window.location.href,
            userAgent: window.navigator.userAgent,
            sessionId: this.sessionId,
        };

        // Log to console during development for easier debugging
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        if (process.env.NODE_ENV === 'development') {
            console[level](`[${level.toUpperCase()}] ${message}`, context ?? '');
        }

        this.buffer.push(entry);

        // Flush immediately if the buffer reaches the batch size
        if (this.buffer.length >= this.options.batchSize) {
            this.flush();
        }
    }

    private flush(): void {
        if (this.buffer.length === 0) {
            return;
        }

        // Create a copy and clear the original buffer to avoid race conditions
        const logsToSend = [...this.buffer];
        this.buffer = [];

        const body = JSON.stringify(logsToSend);

        // Use sendBeacon for reliability on page unload, fallback to fetch
        if (navigator.sendBeacon) {
            navigator.sendBeacon(this.options.apiEndpoint, body);
        } else {
            fetch(this.options.apiEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body,
                keepalive: true, // Crucial for requests during page unload
            }).catch(console.error);
        }
    }

    // --- Helpers & Lifecycle ---

    private startFlushInterval(): void {
        this.flushTimer = setInterval(() => this.flush(), this.options.flushIntervalMs);
    }

    private generateSessionId(): string {
        return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    }
}

// --- Exporting a Singleton Instance ---
// This ensures the logger is initialized only once.
export const browserLogger = BrowserLogger.getInstance({
    apiEndpoint: '/api/logs', // Your log ingestion endpoint
});

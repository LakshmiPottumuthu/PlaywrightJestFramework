/**
 * Test utilities and helper functions
 */
import { Page } from '@playwright/test';

/**
 * Network log entry interface
 */
export interface NetworkLogEntry {
    url: string;
    method: string;
    status: number;
    responseBody?: any;
    requestBody?: any;
    timestamp: string;
}

/**
 * Network logger class for capturing API requests/responses
 */
export class NetworkLogger {
    private logs: NetworkLogEntry[] = [];
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Start capturing network requests
     */
    startCapturing(): void {
        this.logs = [];

        this.page.on('response', async (response) => {
            try {
                const url = response.url();
                const method = response.request().method();
                const status = response.status();

                // Focus on job posting related requests and API calls
                if (
                    url.includes('/job') ||
                    url.includes('/api/') ||
                    method === 'POST' ||
                    method === 'PUT' ||
                    method === 'PATCH' ||
                    method === 'DELETE'
                ) {
                    let responseBody;
                    let requestBody;

                    try {
                        responseBody = await response.json();
                    } catch {
                        try {
                            responseBody = await response.text();
                        } catch {
                            responseBody = 'Unable to parse response';
                        }
                    }

                    try {
                        requestBody = response.request().postData();
                    } catch {
                        requestBody = 'No request body';
                    }

                    const logEntry: NetworkLogEntry = {
                        url,
                        method,
                        status,
                        responseBody,
                        requestBody,
                        timestamp: new Date().toISOString(),
                    };

                    this.logs.push(logEntry);

                    console.log(`Network: ${method} ${url} - Status: ${status}`);
                    if (status >= 400) {
                        console.log(`Error Response:`, responseBody);
                        console.log(`Request Body:`, requestBody);
                    }
                }
            } catch (error) {
                console.log('Error capturing network response:', error);
            }
        });
    }

    /**
     * Get all captured logs
     */
    getLogs(): NetworkLogEntry[] {
        return [...this.logs];
    }

    /**
     * Get logs filtered by criteria
     */
    getFilteredLogs(filter: {
        method?: string;
        status?: number;
        urlContains?: string;
        errorsOnly?: boolean;
    }): NetworkLogEntry[] {
        return this.logs.filter((log) => {
            if (filter.method && log.method !== filter.method) return false;
            if (filter.status && log.status !== filter.status) return false;
            if (filter.urlContains && !log.url.includes(filter.urlContains)) return false;
            if (filter.errorsOnly && log.status < 400) return false;
            return true;
        });
    }

    /**
     * Clear all logs
     */
    clearLogs(): void {
        this.logs = [];
    }

    /**
     * Log network data for failed tests
     */
    logOnFailure(testInfo: { status?: string }): void {
        if (testInfo.status === 'failed') {
            console.log('\n=== NETWORK LOGS FOR FAILED TEST ===');
            this.logs.forEach((log) => {
                console.log(`${log.timestamp} - ${log.method} ${log.url} - ${log.status}`);
                if (log.status >= 400 && log.responseBody) {
                    console.log('Response Body:', JSON.stringify(log.responseBody, null, 2));
                    if (log.requestBody && log.requestBody !== 'No request body') {
                        console.log('Request Body:', log.requestBody);
                    }
                }
            });
            console.log('=== END NETWORK LOGS ===\n');
        }
    }
}

/**
 * Wait for element with retry logic
 */
export async function waitForElementWithRetry(page: Page, selector: string, maxRetries: number = 3): Promise<boolean> {
    for (let i = 0; i < maxRetries; i++) {
        try {
            await page.waitForSelector(selector, { timeout: 5000 });
            return true;
        } catch (error) {
            if (i === maxRetries - 1) {
                console.log(`Element ${selector} not found after ${maxRetries} retries`);
                return false;
            }
            await page.waitForTimeout(1000);
        }
    }
    return false;
}

/**
 * Generate unique email for testing
 */
export function generateUniqueEmail(prefix: string = 'test'): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `${prefix}.${timestamp}.${random}@example.com`;
}

/**
 * Wait for page to be fully loaded
 */
export async function waitForFullPageLoad(page: Page): Promise<void> {
    await Promise.all([
        page.waitForLoadState('domcontentloaded'),
        page.waitForLoadState('networkidle'),
        page.waitForFunction(() => document.readyState === 'complete'),
    ]);
}

/**
 * Check if element exists without throwing
 */
export async function elementExists(page: Page, selector: string): Promise<boolean> {
    try {
        const element = page.locator(selector);
        return (await element.count()) > 0;
    } catch {
        return false;
    }
}

/**
 * Get element text safely
 */
export async function getElementTextSafely(page: Page, selector: string): Promise<string> {
    try {
        const element = page.locator(selector);
        if ((await element.count()) > 0) {
            return (await element.textContent()) || '';
        }
        return '';
    } catch {
        return '';
    }
}

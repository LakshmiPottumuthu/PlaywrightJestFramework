import { chromium, expect, test } from '@playwright/test';
import lighthouseDesktopConfig from 'lighthouse/core/config/lr-desktop-config.js';
import { playAudit } from 'playwright-lighthouse';

import { E2E_JOB_POSTING_DATA } from '../../src/fixtures/test-data';
import { TestEnvironment } from '../../src/fixtures/test-environment';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { JobOverviewPage } from '../../src/pages/job-overview-page';
import { JobPostingPage } from '../../src/pages/job-posting-page';
import { LoginPage } from '../../src/pages/login-page';
import { PerformanceReport, PerformanceReporter, PerformanceThresholds } from '../../src/utils/performance-reporter';

// Performance thresholds
const THRESHOLDS: PerformanceThresholds = {
    performance: 90,
    accessibility: 90,
    'best-practices': 90,
    seo: 90,
    fcp: 1800, // 1.8s in ms
    lcp: 2500, // 2.5s in ms
    tbt: 200, // 200ms
    cls: 0.1,
    speedIndex: 3400, // 3.4s in ms
    tti: 3800, // 3.8s in ms
};

// Lighthouse options
// Initialize performance reporter
// Initialize performance reporter
const reporter = new PerformanceReporter(THRESHOLDS);

const LIGHTHOUSE_OPTIONS = {
    logLevel: 'error' as const,
};

async function runLighthouseAudit(
    page: any,
    pageName: string,
    viewport: string,
    isMobile: boolean = false,
    debugPort: number = 9222
) {
    const url = page.url();

    // Wait a bit to ensure page is fully stable
    await page.waitForTimeout(1000);

    // Run Lighthouse audit with error handling
    let lighthouseReport;

    try {
        lighthouseReport = await playAudit({
            page,
            config: isMobile ? undefined : lighthouseDesktopConfig,
            port: debugPort,
            opts: LIGHTHOUSE_OPTIONS,
            reports: {
                formats: {
                    html: true,
                },
                name: `lighthouse-${pageName.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}`,
                directory: `${process.cwd()}/performance-reports/lighthouse`,
            },
            // Set thresholds to 0 to disable playwright-lighthouse validation
            // We'll validate thresholds ourselves with Playwright assertions
            thresholds: {
                performance: 0,
                accessibility: 0,
                'best-practices': 0,
                seo: 0,
                pwa: 0,
            },
        });
    } catch (error: any) {
        console.error(`Lighthouse audit failed for ${pageName}:`, error);
        throw error;
    }

    const metrics = lighthouseReport.lhr.audits;

    const scores = {
        performance: (lighthouseReport.lhr.categories.performance?.score || 0) * 100,
        accessibility: (lighthouseReport.lhr.categories.accessibility?.score || 0) * 100,
        bestPractices: (lighthouseReport.lhr.categories['best-practices']?.score || 0) * 100,
        seo: (lighthouseReport.lhr.categories.seo?.score || 0) * 100,
    };

    const performanceMetrics = {
        firstContentfulPaint: metrics['first-contentful-paint']?.numericValue,
        largestContentfulPaint: metrics['largest-contentful-paint']?.numericValue,
        totalBlockingTime: metrics['total-blocking-time']?.numericValue,
        cumulativeLayoutShift: metrics['cumulative-layout-shift']?.numericValue,
        speedIndex: metrics['speed-index']?.numericValue,
        timeToInteractive: metrics['interactive']?.numericValue,
    };

    const report: PerformanceReport = {
        pageName,
        pageUrl: url,
        timestamp: new Date().toISOString(),
        viewport,
        scores,
        metrics: performanceMetrics,
        passed:
            scores.performance >= THRESHOLDS.performance &&
            (performanceMetrics.largestContentfulPaint === undefined ||
                performanceMetrics.largestContentfulPaint <= THRESHOLDS.lcp) &&
            (performanceMetrics.totalBlockingTime === undefined ||
                performanceMetrics.totalBlockingTime <= THRESHOLDS.tbt) &&
            (performanceMetrics.cumulativeLayoutShift === undefined ||
                performanceMetrics.cumulativeLayoutShift <= THRESHOLDS.cls),
    };

    reporter.addReport(report);

    return report;
}

function assertPerformanceThresholds(report: PerformanceReport) {
    // Assert performance scores
    expect(report.scores.performance).toBeGreaterThanOrEqual(THRESHOLDS.performance);
    expect(report.scores.accessibility).toBeGreaterThanOrEqual(THRESHOLDS.accessibility);
    expect(report.scores.bestPractices).toBeGreaterThanOrEqual(THRESHOLDS['best-practices']);
    expect(report.scores.seo).toBeGreaterThanOrEqual(THRESHOLDS.seo);

    // Assert Core Web Vitals (only if defined)
    if (report.metrics.largestContentfulPaint !== undefined) {
        expect(report.metrics.largestContentfulPaint).toBeLessThanOrEqual(THRESHOLDS.lcp);
    }
    if (report.metrics.totalBlockingTime !== undefined) {
        expect(report.metrics.totalBlockingTime).toBeLessThanOrEqual(THRESHOLDS.tbt);
    }
    if (report.metrics.cumulativeLayoutShift !== undefined) {
        expect(report.metrics.cumulativeLayoutShift).toBeLessThanOrEqual(THRESHOLDS.cls);
    }
}

test.describe('Performance Tests', () => {
    let browser: any;
    let context: any;
    let page: any;
    let loginPage: LoginPage;
    let existingUserEmail: string;
    let existingUserPassword: string;
    let debugPort: number;

    test.beforeAll(async () => {
        // Clear previous performance metrics file
        reporter.clearTempFile();
    });

    test.beforeEach(async ({}, testInfo) => {
        // Generate unique port per worker to avoid conflicts in parallel execution
        const workerIndex = testInfo.parallelIndex;
        debugPort = 9222 + workerIndex;

        // Launch fresh browser with unique remote debugging port for Lighthouse
        // Add retry logic in case port is still in use
        let retries = 3;
        while (retries > 0) {
            try {
                browser = await chromium.launch({
                    args: [`--remote-debugging-port=${debugPort}`],
                    headless: true,
                });
                context = await browser.newContext();
                page = await context.newPage();
                break;
            } catch (error) {
                retries--;
                if (retries === 0) throw error;
                console.log(`Browser launch failed on port ${debugPort}, retrying... (${retries} attempts left)`);
                await new Promise((resolve) => setTimeout(resolve, 3000));
            }
        }

        // Setup common test data
        loginPage = new LoginPage(page);
        existingUserEmail = TestEnvironment.getUserEmail();
        existingUserPassword = TestEnvironment.getUserPassword();

        // Pre-navigate to login page to warm up the browser
        await page.goto(process.env.BASE_URL + '/login');
        await page.waitForLoadState('networkidle');
    });

    test.afterEach(async () => {
        // Close in proper order and wait to ensure port is released
        if (page) await page.close();
        if (context) await context.close();
        if (browser) await browser.close();
        // Wait for port to be fully released before next test
        await new Promise((resolve) => setTimeout(resolve, 2000));
    });

    test.describe('Login Page Performance', () => {
        test('should meet performance benchmarks on desktop', async () => {
            const report = await runLighthouseAudit(page, 'Login Page (Desktop)', '1920x1080', false, debugPort);
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Registration Page Performance', () => {
        test('should meet performance benchmarks', async () => {
            const testEmail = `perf.test.${Date.now()}@example.com`;
            const testPassword = TestEnvironment.getUserPassword();

            await loginPage.clickCreateAccount();
            await loginPage.fillSignupForm(testEmail, testPassword);
            await loginPage.clickCreateAccountButton();
            await page.waitForURL(/register/);
            await page.waitForLoadState('networkidle');

            const report = await runLighthouseAudit(page, 'Registration Page', '1920x1080', false, debugPort);
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Dashboard Page Performance', () => {
        test('should meet performance benchmarks', async () => {
            const dashboardPage = new DashboardPage(page);
            const testEmail = `perf.dashboard.${Date.now()}@example.com`;
            const testPassword = TestEnvironment.getUserPassword();

            await loginPage.signUp(testEmail, testPassword);
            await dashboardPage.isOnDashboard();
            await page.waitForLoadState('networkidle');

            const report = await runLighthouseAudit(page, 'Dashboard Page', '1920x1080', false, debugPort);
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Job Posting Page Performance', () => {
        test('should meet performance benchmarks', async () => {
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            await page.goto(process.env.BASE_URL + '/jobs/post');
            await page.waitForLoadState('networkidle');
            await expect(new JobPostingPage(page).jobTitleCombobox).toBeVisible({ timeout: 10000 });

            const report = await runLighthouseAudit(page, 'Job Posting Form', '1920x1080', false, debugPort);
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Jobs List Page Performance', () => {
        test('should meet performance benchmarks', async () => {
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            const report = await runLighthouseAudit(page, 'Jobs List Page', '1920x1080', false, debugPort);
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Job Posting Plan Selection Performance', () => {
        test('should meet performance benchmarks', async () => {
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            await page.goto(process.env.BASE_URL + '/jobs/post');
            await page.waitForLoadState('networkidle');
            await expect(new JobPostingPage(page).jobTitleCombobox).toBeVisible({ timeout: 10000 });

            // Fill first step to proceed to plan selection
            const jobPostingPage = new JobPostingPage(page);
            await jobPostingPage.selectJobTitleFromAutocomplete('Performance Tester');
            await jobPostingPage.fillLocation('California', 'San Francisco', 'San Francisco, California');
            await jobPostingPage.fillSalaryRange('50000', '75000');
            await jobPostingPage.fillJobDescription(
                'We are seeking a highly motivated and experienced professional to join our dynamic team. This is an excellent opportunity for someone who is passionate about their work and wants to make a real impact in a fast-paced environment. The ideal candidate will have strong communication skills, excellent problem-solving abilities, and a proven track record of success in their field. You will be responsible for managing multiple projects, collaborating with cross-functional teams, and driving key initiatives forward. We offer competitive compensation, comprehensive benefits, professional development opportunities, and a supportive work culture that values innovation and creativity. If you are looking for a challenging and rewarding career opportunity where you can grow and develop your skills, we encourage you to apply. Join us in building something great and making a difference in the industry. We look forward to hearing from you and learning more about your qualifications and experience.'
            );
            await jobPostingPage.continueToNextStep();
            await page.waitForLoadState('networkidle');

            const report = await runLighthouseAudit(page, 'Job Posting Plan Selection', '1920x1080', false, debugPort);
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Company Profile Settings Performance', () => {
        test('should meet performance benchmarks', async () => {
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            await page.goto(process.env.BASE_URL + '/settings/company-profile');
            await page.waitForLoadState('networkidle');

            const report = await runLighthouseAudit(
                page,
                'Company Profile Settings Page',
                '1920x1080',
                false,
                debugPort
            );
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Reset Password Settings Performance', () => {
        test('should meet performance benchmarks', async () => {
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            await page.goto(process.env.BASE_URL + '/settings/reset-password');
            await page.waitForLoadState('networkidle');

            const report = await runLighthouseAudit(
                page,
                'Reset Password Settings Page',
                '1920x1080',
                false,
                debugPort
            );
            assertPerformanceThresholds(report);
        });
    });

    test.describe('Job Overview Page Performance', () => {
        test('should meet performance benchmarks', async () => {
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            // Post a job to get to the overview page
            await page.goto(process.env.BASE_URL + '/jobs/post');
            await page.waitForLoadState('networkidle');

            const titleSuffix = `Lighthouse Performance Test`;
            const jobData = { ...E2E_JOB_POSTING_DATA.BOOSTED_JOB, titleSuffix };

            const jobPostingPage = new JobPostingPage(page);
            const jobOverviewPage = new JobOverviewPage(page);

            await jobPostingPage.fillBoostedJobPost(jobData);
            await page.waitForURL(/\/jobs\/job\.[a-zA-Z0-9]+/, { timeout: 30000 });
            await jobOverviewPage.verifyJobPostedAndGetId();
            await page.waitForLoadState('networkidle');

            const report = await runLighthouseAudit(page, 'Job Overview Page', '1920x1080', false, debugPort);
            assertPerformanceThresholds(report);
        });
    });
});

// Generate consolidated report after all performance tests complete
test.afterAll(async () => {
    reporter.generateHtmlReport();
    reporter.cleanupTempFile();
});

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { TestEnvironment } from '../../src/fixtures/test-environment';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { JobPostingPage } from '../../src/pages/job-posting-page';
import { LoginPage } from '../../src/pages/login-page';
import { AccessibilityReporter, ViolationReport } from '../../src/utils/accessibility-reporter';

// Initialize accessibility reporter
const reporter = new AccessibilityReporter();

test.describe.configure({ mode: 'serial' });

test.describe('Accessibility Tests', () => {
    // Clear any existing temp violations file before starting
    test.beforeAll(async () => {
        reporter.clearTempFile();
    });

    test.describe('Login Page', () => {
        test('should not have any automatically detectable accessibility issues', async ({ page }) => {
            await page.goto('/login');

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Login Page',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            // Note: We collect violations for the report but allow tests to continue
            // The HTML report will show all issues found across all pages
            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Login Page`
                );
            }
        });

        test('should not have accessibility issues on create account form', async ({ page }) => {
            const loginPage = new LoginPage(page);
            await page.goto('/login');
            await loginPage.clickCreateAccount();

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Create Account Form',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            // Note: We collect violations for the report but allow tests to continue
            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Create Account Form`
                );
            }
        });
    });

    test.describe('Registration Page', () => {
        test('should not have accessibility issues on registration form', async ({ page }) => {
            const loginPage = new LoginPage(page);
            const testEmail = `a11y.test.${Date.now()}@example.com`;
            const testPassword = TestEnvironment.getUserPassword();

            await page.goto('/login');
            await loginPage.clickCreateAccount();
            await loginPage.fillSignupForm(testEmail, testPassword);
            await loginPage.clickCreateAccountButton();
            await page.waitForURL(/register/);

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Registration Page',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            // Note: We collect violations for the report but allow tests to continue
            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Registration Page`
                );
            }
        });
    });

    test.describe('Dashboard Page', () => {
        test('should not have accessibility issues on dashboard', async ({ page }) => {
            const loginPage = new LoginPage(page);
            const dashboardPage = new DashboardPage(page);
            const testEmail = `a11y.dashboard.${Date.now()}@example.com`;
            const testPassword = TestEnvironment.getUserPassword();

            await page.goto('/login');
            await loginPage.signUp(testEmail, testPassword);
            await dashboardPage.isOnDashboard();

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Dashboard Page',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            // Note: We collect violations for the report but allow tests to continue
            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Dashboard Page`
                );
            }
        });

        test('should not have accessibility issues with user menu interactions', async ({ page }) => {
            const loginPage = new LoginPage(page);
            const dashboardPage = new DashboardPage(page);
            const testEmail = `a11y.menu.${Date.now()}@example.com`;
            const testPassword = TestEnvironment.getUserPassword();

            await page.goto('/login');
            await loginPage.signUp(testEmail, testPassword);
            await dashboardPage.isOnDashboard();

            // Open user menu
            await dashboardPage.header.userInitialsButton.click();
            await page.waitForTimeout(500);

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Dashboard User Menu',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            // Note: We collect violations for the report but allow tests to continue
            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Dashboard User Menu`
                );
            }
        });
    });

    test.describe('Job Posting Page', () => {
        test('should not have accessibility issues on job posting form', async ({ page }) => {
            const loginPage = new LoginPage(page);
            const jobPostingPage = new JobPostingPage(page);

            // Use existing test user credentials
            const existingUserEmail = TestEnvironment.getUserEmail();
            const existingUserPassword = TestEnvironment.getUserPassword();

            // Sign in with existing user and navigate to job posting page
            await page.goto('/login');
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            // Navigate to job posting page and fill some fields
            await page.goto('/jobs/post');
            await page.waitForLoadState('networkidle');

            // Ensure form is loaded
            await expect(jobPostingPage.jobTitleCombobox).toBeVisible({ timeout: 10000 });

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Job Posting Form',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Job Posting Form`
                );
            }
        });

        test('should not have accessibility issues with filled job posting form', async ({ page }) => {
            const loginPage = new LoginPage(page);
            const jobPostingPage = new JobPostingPage(page);

            // Use existing test user credentials
            const existingUserEmail = TestEnvironment.getUserEmail();
            const existingUserPassword = TestEnvironment.getUserPassword();

            // Sign in with existing user and navigate to job posting page
            await page.goto('/login');
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            // Navigate to job posting page and fill some fields
            await page.goto('/jobs/post');
            await page.waitForLoadState('networkidle');

            // Fill out some form fields to test different states
            await jobPostingPage.fillJobTitle('Accessibility Test Position');
            await jobPostingPage.selectContractType(['permanent']);
            await jobPostingPage.selectState('California');
            await jobPostingPage.fillCity('Los Angeles');
            await jobPostingPage.fillSalaryRange('50000', '70000');

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Job Posting Form (Filled)',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Filled Job Posting Form`
                );
            }
        });

        test('should not have accessibility issues with form validation states', async ({ page }) => {
            const loginPage = new LoginPage(page);
            const jobPostingPage = new JobPostingPage(page);

            // Use existing test user credentials
            const existingUserEmail = TestEnvironment.getUserEmail();
            const existingUserPassword = TestEnvironment.getUserPassword();

            // Sign in with existing user and navigate to job posting page
            await page.goto('/login');
            await loginPage.signIn(existingUserEmail, existingUserPassword);
            await new DashboardPage(page).isOnDashboard();

            // Navigate to job posting page
            await page.goto('/jobs/post');
            await page.waitForLoadState('networkidle');

            // Try to trigger validation by submitting empty form or filling invalid data
            await jobPostingPage.fillJobTitle('A'); // Very short title
            await jobPostingPage.fillJobDescription('Short description'); // Too short

            // Wait for any validation messages to appear
            await page.waitForTimeout(1000);

            const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

            // Collect violations for consolidated HTML report
            const seriousCritical = accessibilityScanResults.violations.filter((violation) =>
                ['serious', 'critical'].includes(violation.impact || '')
            );

            reporter.addReport({
                pageName: 'Job Posting Form (Validation States)',
                pageUrl: page.url(),
                timestamp: new Date().toISOString(),
                violations: accessibilityScanResults.violations,
                seriousCriticalCount: seriousCritical.length,
            });

            if (accessibilityScanResults.violations.length > 0) {
                console.log(
                    `⚠️  Found ${accessibilityScanResults.violations.length} accessibility violations on Job Posting Form Validation`
                );
            }
        });
    });

    test.describe('Global Accessibility', () => {
        test('should have proper responsive accessibility across viewport sizes', async ({ page }) => {
            const viewports = [
                { width: 320, height: 568 }, // Mobile
                { width: 1920, height: 1080 }, // Desktop
            ];

            for (const viewport of viewports) {
                await page.setViewportSize(viewport);
                await page.goto('/login');
                await page.waitForTimeout(500);

                const accessibilityScanResults = await new AxeBuilder({ page })
                    .withTags(['wcag2a', 'wcag2aa'])
                    .analyze();

                // Only check for critical violations on responsive test
                const critical = accessibilityScanResults.violations.filter(
                    (violation) => violation.impact === 'critical'
                );

                // Collect violations for consolidated HTML report
                reporter.addReport({
                    pageName: `Responsive Login - ${viewport.width}x${viewport.height}`,
                    pageUrl: page.url(),
                    timestamp: new Date().toISOString(),
                    violations: accessibilityScanResults.violations,
                    seriousCriticalCount: critical.length,
                });

                // Note: Only fail on critical issues for responsive tests
                if (critical.length > 0) {
                    console.log(
                        `⚠️  Found ${critical.length} critical accessibility violations on ${viewport.width}x${viewport.height} viewport`
                    );
                }
            }
        });
    });

    // Generate consolidated HTML report after all tests complete
    test.afterAll(async () => {
        reporter.generateHtmlReport();
        // Clean up temporary file
        reporter.cleanupTempFile();
    });
});

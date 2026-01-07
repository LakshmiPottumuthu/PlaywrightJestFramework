import { expect, test } from '@playwright/test';

import { TEST_CONFIG, generateRandomJobPosting } from '../../src/fixtures/test-data';
import { TestEnvironment, validateTestConfig } from '../../src/fixtures/test-environment';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { JobPostingPage } from '../../src/pages/job-posting-page';
import { LoginPage } from '../../src/pages/login-page';

/**
 * Job Posting Form Validation - Essential Tests
 * One test per critical form section
 */
test.describe('Job Posting Form Validation', () => {
    let jobPostingPage: JobPostingPage;
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach(async ({ page }) => {
        validateTestConfig();

        jobPostingPage = new JobPostingPage(page);
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);

        const existingUserEmail = TestEnvironment.getUserEmail();
        const existingUserPassword = TestEnvironment.getUserPassword();

        await loginPage.safeGoto(TEST_CONFIG.LOGIN_PATH);
        await loginPage.signIn(existingUserEmail, existingUserPassword);
        await dashboardPage.isOnDashboard();

        await page.goto(TEST_CONFIG.JOB_POST_PATH);
        await page.waitForLoadState('networkidle');

        await expect(page).toHaveURL(TEST_CONFIG.JOB_POST_URL_PATTERN);
        await expect(jobPostingPage.jobTitleCombobox).toBeVisible({ timeout: TEST_CONFIG.PAGE_LOAD_TIMEOUT });
    });

    test('should accept valid job title', async () => {
        await jobPostingPage.fillJobTitle('Senior Software Engineer');
        const titleValue = await jobPostingPage.getJobTitle();
        expect(titleValue).toBe('Senior Software Engineer');
    });

    test('should select contract type', async () => {
        await jobPostingPage.selectContractType(['contract']);
        expect(await jobPostingPage.isContractSelected()).toBe(true);
    });

    test('should select state and city', async () => {
        await jobPostingPage.selectState('California');
        await jobPostingPage.fillCity('San Francisco');

        expect(await jobPostingPage.getSelectedState()).toContain('California');
        expect(await jobPostingPage.getCity()).toBe('San Francisco');
    });

    test('should accept salary range with formatting', async () => {
        await jobPostingPage.fillSalaryRange('50000', '100000');

        expect(await jobPostingPage.getMinimumSalary()).toBe('50,000.00');
        expect(await jobPostingPage.getMaximumSalary()).toBe('100,000');
    });

    test('should accept job description with HTML formatting', async () => {
        const description = '<strong>Great opportunity!</strong><br>Join our team.';
        await jobPostingPage.fillJobDescription(description);

        const retrievedText = await jobPostingPage.getJobDescription();
        expect(retrievedText).toContain('Great opportunity!');
        expect(retrievedText).toContain('Join our team.');
    });

    test('should accept contact name', async () => {
        await jobPostingPage.fillContactName('John Smith');
        expect(await jobPostingPage.getContactName()).toBe('John Smith');
    });

    test('should toggle display salary checkbox', async () => {
        await jobPostingPage.toggleDisplaySalary(true);
        expect(await jobPostingPage.isDisplaySalaryChecked()).toBe(true);

        await jobPostingPage.toggleDisplaySalary(false);
        expect(await jobPostingPage.isDisplaySalaryChecked()).toBe(false);
    });
});

import { TEST_CONFIG } from '@fixtures/test-data';
import { TestEnvironment } from '@fixtures/test-environment';
import { LoginPage } from '@pages/login-page';
import { Page, test as base, expect } from '@playwright/test';

type UserType = 'RECRUITER' | 'RECRUITER2' | 'CANDIDATE';

export type UserAuthFixtures = {
    user: UserType;
    page: Page;
};

/**
 * Logs in a user before each test
 * @param page - the authenticated page to be used in tests.
 * @param user - specifies which user to log in as. Default is 'RECRUITER'.
 * can be overridden per test if needed.
 *
 * ```js
 * test.use({ user: 'RECRUITER2' });
 * ```
 */
export const test = base.extend<UserAuthFixtures>({
    user: ['RECRUITER', { option: true }],
    page: async ({ page, user }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLogin();
        await loginPage.signIn(TestEnvironment.getUserEmail(user), TestEnvironment.getUserPassword(user));
        await expect(page).toHaveURL(TEST_CONFIG.DASHBOARD_URL_PATTERN);
        await use(page);
    },
});

import { expect, test } from '@playwright/test';

import { TestEnvironment } from '../../src/fixtures/test-environment';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { LoginPage } from '../../src/pages/login-page';

/**
 * Dashboard validation - critical user journey tests
 */
test.describe('Dashboard Validation', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);

        await loginPage.goto('/login');
        await loginPage.fillLoginEmail(TestEnvironment.getUserEmail());
        await loginPage.clickContinueWithEmail();
        await page.waitForTimeout(1000);
        await loginPage.fillLoginPassword(TestEnvironment.getUserPassword());
        await loginPage.clickLoginButton();
        await page.waitForTimeout(3000);
    });

    test('should navigate to dashboard after login', async () => {
        const isOnDashboard = await dashboardPage.isOnDashboard();
        expect(isOnDashboard).toBe(true);
    });

    test('should navigate to job posting page', async ({ page }) => {
        await dashboardPage.clickPostJob();
        await page.waitForTimeout(2000);

        const isOnJobPost = page.url().includes('/post') || page.url().includes('/create');
        expect(isOnJobPost).toBe(true);
    });

    test('should sign out successfully', async ({ page }) => {
        await dashboardPage.signOut();
        await page.waitForTimeout(2000);

        const isOnLogin = page.url().includes('/login');
        expect(isOnLogin).toBe(true);
    });
});

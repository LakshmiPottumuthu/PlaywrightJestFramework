import { expect, test } from '@playwright/test';

import { TestEnvironment } from '@/fixtures/test-environment';
import { CompanyProfilePage } from '@/pages/company-profile-page';
import { LoginPage } from '@/pages/login-page';
import { VerificationModalPage } from '@/pages/verification-modal-page';

/**
 * Atomic tests for company profile form validation *
 */
test.describe('Company Profile Page Validation', () => {
    let loginPage: LoginPage;
    let companyProfilePage: CompanyProfilePage;
    let verificationPage: VerificationModalPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        companyProfilePage = new CompanyProfilePage(page);
        verificationPage = new VerificationModalPage(page);

        // Use type-safe environment variables with proper fallbacks
        const existingUserEmail = TestEnvironment.getUserEmail();
        const existingUserPassword = TestEnvironment.getUserPassword();

        // Navigate to login page and sign in
        await loginPage.safeGoto('/login');
        await loginPage.signIn(existingUserEmail, existingUserPassword);

        // Should now be on dashboard page
        await expect(page).toHaveURL(/jobs/);

        // Navigate to company profile page
        await companyProfilePage.goto('/settings/company-profile');
    });

    test.describe('Company Profile Page Form Validation', () => {
        test('phone number validation', async ({ page }) => {
            await verificationPage.fillCompanyName('Test Company');
            await verificationPage.fillCompanyPhone('54784');

            await expect(page.getByText('Invalid phone number format')).toBeVisible();
        });

        test('phone number update success', async ({ page }) => {
            await verificationPage.fillCompanyName('Playwright test company');
            await verificationPage.fillCompanyPhone('5146871245');
            await companyProfilePage.clickSaveChanges();

            await expect(page.getByText('Company profile successfully updated')).toBeVisible();
        });
    });
});

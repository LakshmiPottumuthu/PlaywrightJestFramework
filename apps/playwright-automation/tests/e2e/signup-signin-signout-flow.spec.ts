import { expect, test } from '@playwright/test';

import { TestEnvironment } from '../../src/fixtures/test-environment';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { LoginPage } from '../../src/pages/login-page';
import { VerificationModalPage } from '../../src/pages/verification-modal-page';
import { generateUniqueEmail } from '../../src/utils/test-helpers';

test.describe('Sign-up → Sign-in → Sign-out Flow', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let verificationModal: VerificationModalPage;
    const testEmail = generateUniqueEmail('test.automation');
    const testPassword = process.env.RECRUITER_PASSWORD || '';

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        verificationModal = new VerificationModalPage(page);

        // Use safe navigation to avoid test failures when environment is unreachable
        const navigated = await loginPage.safeGoto('/login');
        if (!navigated) {
            test.skip(true, 'Login page unreachable; skipping e2e flow tests.');
        }
    });

    test('should complete full user flow: signup → signin → signout', async ({ page }) => {
        await loginPage.signUp(testEmail, testPassword);
        await expect(page).toHaveURL(/jobs/);

        await dashboardPage.signOut();
        await expect(page).toHaveURL(/login/);

        await loginPage.signIn(testEmail, testPassword);
        await expect(page).toHaveURL(/jobs/);
    });

    test.skip('should complete signup with verification - minimal info (mandatory fields only)', async ({ page }) => {
        const verificationEmail = generateUniqueEmail('test.automation');

        await loginPage.signUp(verificationEmail, testPassword);
        await expect(page).toHaveURL(/jobs/);

        // Complete verification with minimal info (modal should be present after signup)
        await verificationModal.completeVerificationWithMinimalInfo('Test Minimal Company Ltd');

        // Verify success message
        await verificationModal.waitForVerificationSuccess();
        await expect(verificationModal.thankYouHeading).toBeVisible();
        await expect(verificationModal.thankYouHeading).toContainText('Thank You!');
        await expect(verificationModal.successMessage).toContainText('We are checking your details');

        // Close modal
        await verificationModal.closeVerificationModal();
    });

    test.skip('should complete signup with verification - full info (all fields)', async ({ page }) => {
        const verificationEmail = generateUniqueEmail('test.automation');

        await loginPage.signUp(verificationEmail, testPassword);
        await expect(page).toHaveURL(/jobs/);

        // Complete verification with full info (modal should be present after signup)
        await verificationModal.completeVerificationWithFullInfo({
            companyName: 'Test Full Info Company Ltd',
            phone: '555-123-4567',
            website: '', // Explicitly no website to trigger checkbox
            address: {
                line1: '123 Test Street',
                line2: 'Suite 100',
                apartment: 'Unit A',
                city: 'Boston',
                state: 'Massachusetts',
                zipCode: '02108',
            },
        });

        // Verify success message
        await verificationModal.waitForVerificationSuccess();
        await expect(verificationModal.thankYouHeading).toBeVisible();
        await expect(verificationModal.successMessage).toContainText('We are checking your details');

        // Close modal and verify we can proceed
        await verificationModal.closeVerificationModal();
        await verificationModal.closeVerificationModal();
    });

    test.skip('should complete full user flow with verification: signup → verify → signin → signout', async ({
        page,
    }) => {
        const fullFlowEmail = generateUniqueEmail('test.automation');

        // Sign up
        await loginPage.signUp(fullFlowEmail, testPassword);
        await expect(page).toHaveURL(/jobs/);

        // Complete verification
        await verificationModal.completeVerificationWithMinimalInfo('Test Full Flow Company');
        await verificationModal.waitForVerificationSuccess();
        await verificationModal.closeVerificationModal();

        // Sign out
        await dashboardPage.signOut();
        await expect(page).toHaveURL(/login/);

        // Sign in again
        await loginPage.signIn(fullFlowEmail, testPassword);
        await expect(page).toHaveURL(/jobs/);

        // Verify no welcome modal appears (verification already completed)
        await expect(verificationModal.welcomeModal).not.toBeVisible({ timeout: 3000 });
        await expect(dashboardPage.postJobButton).toBeVisible();
    });

    test('should login as existing user', async ({ page }) => {
        const existingUserEmail = TestEnvironment.getUserEmail();
        const existingUserPassword = TestEnvironment.getUserPassword();

        await loginPage.signIn(existingUserEmail, existingUserPassword);
        await expect(page).toHaveURL(/jobs/);
    });
});

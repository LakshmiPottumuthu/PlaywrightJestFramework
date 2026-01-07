import { expect, test } from '@playwright/test';

import { generateRandomUser } from '../../src/fixtures/test-data';
import { TestEnvironment } from '../../src/fixtures/test-environment';
import { LoginPage } from '../../src/pages/login-page';

/**
 * Atomic tests for authentication flow validation
 * Tests login, signup, and password reset validation rules
 */
test.describe('Authentication Validation', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto('/login');
    });

    test.describe('Login Form UI Elements', () => {
        test('should navigate to login page successfully', async () => {
            await expect(loginPage.page).toHaveURL(/\/login/);
        });

        test('should have valid contact support link', async () => {
            const href = await loginPage.getContactSupportHref();
            expect(href).toBeTruthy();
        });

        test('should show candidate button', async () => {
            const isVisible = await loginPage.isCandidateButtonVisible();
            expect(isVisible).toBe(true);
        });
    });

    test.describe('Signup Form Functionality', () => {
        test.beforeEach(async () => {
            await loginPage.clickCreateAccount();
            await loginPage.page.waitForTimeout(500);
        });

        test('should navigate to signup form', async () => {
            await expect(loginPage.page).toHaveURL(/\/login/);
        });

        test('should disable create account button when form is empty', async () => {
            const isEnabled = await loginPage.isCreateAccountButtonEnabled();
            expect(isEnabled).toBe(false);
        });

        test('should enable create account button with valid credentials', async () => {
            const userData = generateRandomUser();
            await loginPage.fillSignupForm(userData.email, TestEnvironment.getUserPassword());
            await loginPage.page.waitForTimeout(500);

            const isEnabled = await loginPage.isCreateAccountButtonEnabled();
            expect(isEnabled).toBe(true);
        });

        test('should allow navigation back to login', async ({ page }) => {
            await loginPage.goBackToLogin();
            await page.waitForTimeout(500);

            const isOnLogin = page.url().includes('/login');
            expect(isOnLogin).toBe(true);
        });

        test('should require minimum password length', async ({ page }) => {
            const userData = generateRandomUser();
            await loginPage.fillSignupForm(userData.email, '12345'); // Less than 6 chars
            await page.keyboard.press('Tab');
            await page.waitForTimeout(500);

            const isEnabled = await loginPage.isCreateAccountButtonEnabled();
            expect(isEnabled).toBe(false);
        });

        test('should accept password with 6 or more characters', async () => {
            const userData = generateRandomUser();
            await loginPage.fillSignupForm(userData.email, '123456'); // Exactly 6 chars
            await loginPage.page.waitForTimeout(500);

            const isEnabled = await loginPage.isCreateAccountButtonEnabled();
            expect(isEnabled).toBe(true);
        });
    });

    test.describe('Registration Flow', () => {
        test('should navigate to registration after signup', async ({ page }) => {
            const userData = generateRandomUser();

            await loginPage.clickCreateAccount();
            await loginPage.fillSignupForm(userData.email, TestEnvironment.getUserPassword());
            await loginPage.submitSignup();

            await page.waitForTimeout(2000);
            const isOnRegister = page.url().includes('/register');
            expect(isOnRegister).toBe(true);
        });

        test('should require both first and last names', async ({ page }) => {
            const userData = generateRandomUser();

            await loginPage.clickCreateAccount();
            await loginPage.fillSignupForm(userData.email, TestEnvironment.getUserPassword());
            await loginPage.submitSignup();

            await expect(page).toHaveURL(/\/register/);

            // Wait for the registration form to be fully loaded
            await page.waitForLoadState('networkidle');

            const continueButton = page.getByRole('button', { name: /continue/i });

            // Wait for the button to be visible
            await expect(continueButton).toBeVisible();

            // Check if button is disabled when no names are entered
            await expect(continueButton).toBeDisabled();
        });
    });
});

import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

export class LoginPage extends BasePage {
    private readonly loginEmailInput: Locator;
    private readonly loginPasswordInput: Locator;
    private readonly loginButton: Locator;
    private readonly continueWithEmailButton: Locator;
    private readonly createAccountButton: Locator;
    private readonly contactSupportLink: Locator;
    private readonly candidateLink: Locator;
    private readonly forgotPasswordLink: Locator;
    private readonly signupEmailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly createAccountSubmitButton: Locator;
    private readonly backButton: Locator;
    private readonly passwordVisibilityToggle: Locator;
    private readonly clearEmailButton: Locator;
    private readonly emailValidation: Locator;
    private readonly passwordValidation: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly businessNameInput: Locator;
    private readonly continueButton: Locator;
    private readonly finalCreateAccountButton: Locator;
    private readonly logoutButton: Locator;
    private readonly userMenu: Locator;
    private readonly welcomeText: Locator;
    private readonly forgotPasswordHeader: Locator;

    constructor(page: Page) {
        super(page);

        this.loginEmailInput = page.getByRole('textbox', { name: /email/i });
        this.loginPasswordInput = page.getByRole('textbox', { name: /password/i });
        this.loginButton = page.getByRole('button', { name: /log in|sign in|continue/i });
        this.continueWithEmailButton = page.getByRole('button', { name: /continue with email/i });
        this.createAccountButton = page.getByRole('button', { name: /create a new account/i });
        this.contactSupportLink = page.getByRole('link', { name: /contact support/i });
        this.candidateLink = page.getByRole('button', { name: /i'm a candidate/i });
        this.forgotPasswordLink = page.getByRole('link', { name: /forgot password|reset password/i });
        this.signupEmailInput = page.getByRole('textbox', { name: /work email/i });
        this.passwordInput = page.getByRole('textbox', { name: /password/i });
        this.createAccountSubmitButton = page.getByRole('button', { name: /^create account$/i });
        this.backButton = page.getByRole('button', { name: /back/i });
        this.passwordVisibilityToggle = page
            .locator('button')
            .filter({ hasText: /visibility/ })
            .or(page.locator('img[alt*="visibility"]'))
            .first();
        this.clearEmailButton = page
            .locator('button')
            .filter({ hasText: /cancel/ })
            .or(page.locator('img[alt="cancel"]'))
            .first();
        this.emailValidation = page.locator('[role="alert"]', { hasText: /email/i });
        this.passwordValidation = page.locator('[role="alert"], div', { hasText: /password/i });
        this.firstNameInput = page.getByRole('textbox', { name: /first name/i });
        this.lastNameInput = page.getByRole('textbox', { name: /last name/i });
        this.businessNameInput = page.getByRole('textbox', { name: /business name/i });
        this.continueButton = page.getByRole('button', { name: /continue/i });
        this.finalCreateAccountButton = page.getByRole('button', { name: /create account/i });
        this.logoutButton = page.getByRole('button', { name: /logout|sign out/i });
        this.userMenu = page.locator('[data-testid="user-menu"], [data-testid="profile"]');
        this.welcomeText = page.getByText(/welcome/i);
        this.forgotPasswordHeader = page.getByRole('heading', { name: /forgot|reset password/i });
    }

    async navigateToLogin() {
        const ok = await this.safeGoto('/login');
        if (ok) {
            await this.waitForPageLoad();
        }
    }

    async navigateToSignup() {
        await this.navigateToLogin();
        await this.createAccountButton.click();
        await this.waitForPageLoad();
    }

    async fillEmail(email: string) {
        await this.fillInput(this.signupEmailInput, email);
    }

    async clickContinueWithEmail() {
        await this.continueWithEmailButton.click();
    }

    async clickCreateAccount() {
        await this.createAccountButton.click();
        await this.waitForPageLoad();
    }

    async fillSignupForm(email: string, password: string) {
        await this.fillInput(this.signupEmailInput, email);
        await this.fillInput(this.passwordInput, password);
    }

    // ================= LOGIN FORM HELPERS =================
    async fillLoginEmail(email: string) {
        await this.fillInput(this.loginEmailInput, email);
    }

    async fillLoginPassword(password: string) {
        await this.fillInput(this.loginPasswordInput, password);
    }

    async focusLoginPassword() {
        await this.loginPasswordInput.click();
    }

    async focusLoginEmail() {
        await this.loginEmailInput.click();
    }

    async submitSignup() {
        await this.createAccountSubmitButton.click();
        await this.waitForPageLoad();
    }

    async clickCreateAccountButton() {
        await this.createAccountSubmitButton.click();
        await this.waitForPageLoad();
    }

    async completeSignup(email: string, password: string) {
        await this.fillSignupForm(email, password);
        await this.submitSignup();
    }

    async fillRegistrationNames(firstName: string, lastName: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
    }

    async submitRegistrationNames() {
        await this.continueButton.click();
        await this.waitForPageLoad();
    }

    async fillBusinessName(businessName: string) {
        await this.businessNameInput.fill(businessName);
    }

    async submitBusinessName() {
        await this.finalCreateAccountButton.click();
        await this.waitForPageLoad();
    }

    async isBusinessNameVisible(): Promise<boolean> {
        return await this.businessNameInput.isVisible({ timeout: 5000 }).catch(() => false);
    }

    async togglePasswordVisibility() {
        const isVisible = await this.passwordVisibilityToggle.isVisible({ timeout: 2000 }).catch(() => false);
        if (isVisible) {
            await this.passwordVisibilityToggle.click();
        }
    }

    async clearEmail() {
        const isVisible = await this.clearEmailButton.isVisible({ timeout: 2000 });
        if (isVisible) {
            await this.clearEmailButton.click();
        } else {
            await this.signupEmailInput.selectText();
            await this.signupEmailInput.press('Delete');
        }
    }

    async goBackToLogin() {
        await this.backButton.click();
        await this.waitForPageLoad();
    }

    async isContinueButtonEnabled(): Promise<boolean> {
        const isVisible = await this.continueWithEmailButton.isVisible({ timeout: 5000 });
        return isVisible ? await this.continueWithEmailButton.isEnabled() : false;
    }

    async isCreateAccountButtonEnabled(): Promise<boolean> {
        const isVisible = await this.createAccountSubmitButton.isVisible({ timeout: 5000 });
        return isVisible ? await this.createAccountSubmitButton.isEnabled() : false;
    }

    async getEmailValidationMessage(): Promise<string> {
        const isVisible = await this.emailValidation.isVisible({ timeout: 2000 });
        if (isVisible) {
            return (await this.emailValidation.textContent()) || '';
        }
        // Try signup field first then login field
        if (await this.signupEmailInput.isVisible({ timeout: 500 }).catch(() => false)) {
            return (await this.signupEmailInput.evaluate((el: HTMLInputElement) => el.validationMessage)) || '';
        }
        if (await this.loginEmailInput.isVisible({ timeout: 500 }).catch(() => false)) {
            return (await this.loginEmailInput.evaluate((el: HTMLInputElement) => el.validationMessage)) || '';
        }
        return '';
    }

    async getPasswordValidationMessage(): Promise<string> {
        const isVisible = await this.passwordValidation.isVisible({ timeout: 2000 });
        if (isVisible) {
            return (await this.passwordValidation.textContent()) || '';
        }
        // Determine which password field is in context
        if (await this.passwordInput.isVisible({ timeout: 500 }).catch(() => false)) {
            return (await this.passwordInput.evaluate((el: HTMLInputElement) => el.validationMessage)) || '';
        }
        if (await this.loginPasswordInput.isVisible({ timeout: 500 }).catch(() => false)) {
            return (await this.loginPasswordInput.evaluate((el: HTMLInputElement) => el.validationMessage)) || '';
        }
        return '';
    }

    async verifyEmailValidation(message: string) {
        const emailValidationLocator = this.page.locator('[role="alert"]', { hasText: message }).first();
        await this.verifyElementVisible(emailValidationLocator);
    }

    async verifyPasswordValidation(message: string) {
        const passwordValidationLocator = this.page.locator('[role="alert"], div').filter({ hasText: message }).first();
        await this.verifyElementVisible(passwordValidationLocator);
    }

    async verifyContactSupportLink(): Promise<boolean> {
        const isVisible = await this.contactSupportLink.isVisible({ timeout: 5000 });
        if (!isVisible) return false;
        const target = await this.contactSupportLink.getAttribute('target');
        const href = await this.contactSupportLink.getAttribute('href');
        return target === '_blank' || Boolean(href && href.startsWith('http'));
    }

    async clickCandidateLink(): Promise<Page> {
        return await this.clickLinkInNewTab(this.candidateLink);
    }

    async fillLoginForm(email: string, password: string) {
        await this.fillInput(this.loginEmailInput, email);
        await this.fillInput(this.loginPasswordInput, password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
        await this.waitForPageLoad();
    }

    async fillPassword(password: string) {
        await this.fillInput(this.loginPasswordInput, password);
    }

    async clickSignInButton() {
        await this.loginButton.click();
        await this.waitForPageLoad();
    }

    async signUp(
        email: string,
        password: string,
        firstName: string = 'Test',
        lastName: string = 'User',
        businessName: string = 'Test Company'
    ) {
        await this.clickCreateAccount();
        await this.fillSignupForm(email, password);
        await this.clickCreateAccountButton();
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.continueButton.click();
        await this.businessNameInput.fill(businessName);
        await this.finalCreateAccountButton.click();
        await this.page.waitForURL(/jobs/, { timeout: 30000 });
    }

    async signIn(email: string, password: string) {
        await this.fillEmail(email);
        await this.clickContinueWithEmail();
        await this.page.waitForTimeout(1000);
        await this.fillPassword(password);
        await this.clickSignInButton();
        await this.page.waitForURL(/jobs/, { timeout: 30000 });
    }

    async login(email: string, password: string) {
        await this.fillLoginForm(email, password);
        await this.clickLoginButton();
    }

    async isLoginButtonEnabled(): Promise<boolean> {
        const isVisible = await this.loginButton.isVisible({ timeout: 5000 });
        return isVisible ? await this.loginButton.isEnabled() : false;
    }

    async clickForgotPassword() {
        await this.forgotPasswordLink.click();
        await this.waitForPageLoad();
    }

    async isForgotPasswordLinkVisible(): Promise<boolean> {
        return await this.forgotPasswordLink.isVisible({ timeout: 3000 }).catch(() => false);
    }

    async isOnForgotPasswordPage(): Promise<boolean> {
        return await this.forgotPasswordHeader.isVisible({ timeout: 5000 }).catch(() => false);
    }

    async isContactSupportLinkVisible(): Promise<boolean> {
        return await this.contactSupportLink.isVisible({ timeout: 3000 }).catch(() => false);
    }

    async getContactSupportHref(): Promise<string | null> {
        if (await this.contactSupportLink.isVisible({ timeout: 2000 }).catch(() => false)) {
            return await this.contactSupportLink.getAttribute('href');
        }
        return null;
    }

    async isCandidateButtonVisible(): Promise<boolean> {
        return await this.candidateLink.isVisible({ timeout: 2000 }).catch(() => false);
    }

    async getPasswordInputType(): Promise<string | null> {
        if (await this.loginPasswordInput.isVisible({ timeout: 500 }).catch(() => false)) {
            return await this.loginPasswordInput.getAttribute('type');
        }
        if (await this.passwordInput.isVisible({ timeout: 500 }).catch(() => false)) {
            return await this.passwordInput.getAttribute('type');
        }
        return null;
    }

    async isPasswordHidden(): Promise<boolean> {
        const type = await this.getPasswordInputType();
        return type === 'password';
    }

    async isLoggedIn(): Promise<boolean> {
        const logoutVisible = await this.logoutButton.isVisible({ timeout: 2000 });
        const userMenuVisible = await this.userMenu.isVisible({ timeout: 2000 });
        const welcomeVisible = await this.welcomeText.isVisible({ timeout: 2000 });
        return logoutVisible || userMenuVisible || welcomeVisible;
    }

    async logout() {
        const isVisible = await this.logoutButton.isVisible({ timeout: 2000 });
        if (isVisible) {
            await this.logoutButton.click();
            await this.waitForPageLoad();
        }
    }
}

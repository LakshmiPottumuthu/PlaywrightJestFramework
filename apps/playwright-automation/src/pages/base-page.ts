import { Locator, Page, expect } from '@playwright/test';

/**
 * Base Page class containing common functionality for all page objects
 * Following Page Object Model (POM) pattern
 */
export abstract class BasePage {
    public readonly page: Page;
    protected readonly baseURL: string;

    protected constructor(page: Page) {
        this.page = page;
        this.baseURL = process.env.BASE_URL || 'https://recruiter-web.eks-staging.resume-library.com';
    }

    /**
     * Navigate to a specific path
     */
    async goto(path: string = '') {
        await this.page.goto(`${this.baseURL}${path}`);
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Safe navigation that returns boolean rather than throwing on network errors.
     */
    async safeGoto(path: string = ''): Promise<boolean> {
        try {
            await this.page.goto(`${this.baseURL}${path}`, { timeout: 30000 });
            await this.page.waitForLoadState('domcontentloaded');
            return true;
        } catch (e) {
            console.warn(`WARN: safeGoto failed for ${path}:`, e);
            return false;
        }
    }

    /**
     * Wait for an element to be visible
     */
    async waitForElement(locator: Locator, timeout: number = 30000) {
        await locator.waitFor({ state: 'visible', timeout });
    }

    /**
     * Wait for an element to be hidden
     */
    async waitForElementToHide(locator: Locator, timeout: number = 30000) {
        await locator.waitFor({ state: 'hidden', timeout });
    }

    /**
     * Check if element is visible
     */
    async isElementVisible(locator: Locator): Promise<boolean> {
        try {
            await locator.waitFor({ state: 'visible', timeout: 5000 });
            return await locator.isVisible();
        } catch {
            return false;
        }
    }

    /**
     * Scroll element into view
     */
    async scrollIntoView(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
    }

    /**
     * Take screenshot of the page
     */
    async takeScreenshot(name: string) {
        await this.page.screenshot({
            path: `test-results/screenshots/${name}-${Date.now()}.png`,
            fullPage: true,
        });
    }

    /**
     * Get current URL
     */
    getCurrentUrl(): string {
        return this.page.url();
    }

    /**
     * Get page title
     */
    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Check if link opens in new tab
     */
    async checkLinkOpensInNewTab(linkLocator: Locator): Promise<boolean> {
        const target = await linkLocator.getAttribute('target');
        return target === '_blank';
    }

    /**
     * Click link and verify it opens in new tab
     */
    async clickLinkInNewTab(linkLocator: Locator): Promise<Page> {
        const [newPage] = await Promise.all([this.page.context().waitForEvent('page'), linkLocator.click()]);
        await newPage.waitForLoadState();
        return newPage;
    }

    /**
     * Wait for page to load completely
     */
    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Clear and fill input field
     */
    async fillInput(locator: Locator, text: string) {
        await locator.clear();
        await locator.fill(text);
    }

    /**
     * Type text with delay (useful for testing real-time validation)
     */
    async typeSlowly(locator: Locator, text: string, delay: number = 100) {
        await locator.clear();
        await locator.type(text, { delay });
    }

    /**
     * Verify element contains text
     */
    async verifyElementText(locator: Locator, expectedText: string) {
        await expect(locator).toContainText(expectedText);
    }

    /**
     * Verify element is visible
     */
    async verifyElementVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    /**
     * Verify element is hidden
     */
    async verifyElementHidden(locator: Locator) {
        await expect(locator).toBeHidden();
    }

    /**
     * Verify element is enabled
     */
    async verifyElementEnabled(locator: Locator) {
        await expect(locator).toBeEnabled();
    }

    /**
     * Verify element is disabled
     */
    async verifyElementDisabled(locator: Locator) {
        await expect(locator).toBeDisabled();
    }

    /**
     * Get validation message for a field
     */
    async getValidationMessage(fieldLocator: Locator): Promise<string> {
        // Look for validation message near the field
        const validationSelector = '[role="alert"]';
        const validation = this.page.locator(validationSelector).first();

        if (await validation.isVisible()) {
            return (await validation.textContent()) || '';
        }

        // Check for HTML5 validation message
        const validationMessage = await fieldLocator.evaluate((el: HTMLInputElement) => el.validationMessage);
        return validationMessage || '';
    }

    /**
     * Verify validation message appears
     */
    async verifyValidationMessage(expectedMessage: string) {
        const validationLocator = this.page.locator('[role="alert"]', { hasText: expectedMessage });
        await expect(validationLocator).toBeVisible();
    }
}

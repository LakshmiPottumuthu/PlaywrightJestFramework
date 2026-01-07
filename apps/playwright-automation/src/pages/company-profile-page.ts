import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

/**
 * Company Profile Page Object Model
 * Handles company profile-specific functionality (updating company details, click button etc.)
 * Note: Verification modal functionality moved to VerificationModalPage
 */
export class CompanyProfilePage extends BasePage {
    readonly saveChangesButton: Locator;
    readonly companyNameInput: Locator;
    readonly companyPhoneInput: Locator;

    constructor(page: Page) {
        super(page);

        // Company profile page elements
        this.saveChangesButton = page.getByRole('button', { name: 'Save Changes', exact: true }).first();
        this.companyNameInput = page.getByRole('textbox', { name: /companyName/i });
        this.companyPhoneInput = page.getByRole('textbox', { name: /companyPhoneNumber/i });
    }

    async isOnCompanyProfile(): Promise<boolean> {
        return await this.page.url().includes('/settings/company-profile');
    }

    async clickSaveChanges() {
        await this.saveChangesButton.click();
        await this.waitForPageLoad();
    }
}

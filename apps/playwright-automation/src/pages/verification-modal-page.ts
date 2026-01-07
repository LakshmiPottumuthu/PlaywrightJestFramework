import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

/**
 * Business Verification Modal Page Object Model
 * Handles all business verification modal functionality
 */
export class VerificationModalPage extends BasePage {
    // Welcome modal elements
    readonly welcomeModal: Locator;
    readonly welcomeHeading: Locator;
    readonly beginVerificationButton: Locator;

    // Verification modal elements
    readonly verificationModal: Locator;
    readonly verificationHeading: Locator;
    readonly companyNameInput: Locator;
    readonly companyPhoneInput: Locator;
    readonly companyWebsiteInput: Locator;
    readonly noWebsiteCheckbox: Locator;
    readonly addressLine1Input: Locator;
    readonly addressLine2Input: Locator;
    readonly apartmentInput: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipCodeInput: Locator;
    readonly submitVerificationButton: Locator;

    // Success modal elements
    readonly thankYouHeading: Locator;
    readonly successMessage: Locator;
    readonly closeModalButton: Locator;
    readonly closeDialogButton: Locator;

    constructor(page: Page) {
        super(page);

        // Welcome modal
        this.welcomeModal = page.locator('dialog').filter({ hasText: /Great to see you/i });
        this.welcomeHeading = page.getByRole('heading', { name: /Great to see you/i });
        this.beginVerificationButton = page.getByRole('button', { name: /Begin Verification/i });

        // Verification modal
        this.verificationModal = page.locator('dialog').filter({ hasText: /Business Verification/i });
        this.verificationHeading = page.getByRole('heading', { name: /Business Verification/i });
        this.companyNameInput = page.getByRole('textbox', { name: /Company Name/i });
        this.companyPhoneInput = page.getByRole('textbox', { name: /Company Phone Number/i });
        this.companyWebsiteInput = page.getByRole('textbox', { name: /Company Website/i });
        this.noWebsiteCheckbox = page.getByRole('checkbox', { name: /My company doesn't have a website/i });

        // Address fields
        this.addressLine1Input = page.getByRole('textbox', { name: /Address Line 1/i });
        this.addressLine2Input = page.getByRole('textbox', { name: /Address Line 2/i });
        this.apartmentInput = page.getByRole('textbox', { name: /Apartment, suite, or unit/i });
        this.cityInput = page.getByRole('textbox', { name: /Town or City/i });
        this.stateInput = page.getByRole('textbox', { name: /State/i });
        this.zipCodeInput = page.getByRole('textbox', { name: /ZIP Code/i });

        this.submitVerificationButton = page.getByRole('button', { name: /Submit for Verification/i });

        // Success modal
        this.thankYouHeading = page.getByRole('heading', { name: /Thank You!/i });
        this.successMessage = page.getByText(/We are checking your details/i);
        this.closeModalButton = page.getByRole('button', { name: /^Close$/i });
        this.closeDialogButton = page.getByRole('button', { name: /Close dialog/i });
    }

    // Welcome modal methods
    async isWelcomeModalVisible(): Promise<boolean> {
        return await this.welcomeModal.isVisible();
    }

    async clickBeginVerification() {
        await this.beginVerificationButton.waitFor({ state: 'visible', timeout: 15000 });
        await this.beginVerificationButton.click();
        await this.page.waitForTimeout(2000);
    }

    // Verification modal methods
    async isVerificationModalVisible(): Promise<boolean> {
        return await this.verificationModal.isVisible();
    }

    async fillCompanyName(name: string) {
        await this.companyNameInput.fill(name);
    }

    async fillCompanyPhone(phone: string) {
        await this.companyPhoneInput.fill(phone);
    }

    async fillCompanyWebsite(website: string) {
        await this.companyWebsiteInput.fill(website);
    }

    async checkNoWebsite() {
        // Try clicking the label/text instead of the checkbox itself to avoid overlay issues
        await this.page.getByText("My company doesn't have a website").click();
    }

    async fillAddress({
        line1,
        line2,
        apartment,
        city,
        state,
        zipCode,
    }: {
        line1?: string;
        line2?: string;
        apartment?: string;
        city?: string;
        state?: string;
        zipCode?: string;
    }) {
        if (line1) await this.addressLine1Input.fill(line1);
        if (line2) await this.addressLine2Input.fill(line2);
        if (apartment) await this.apartmentInput.fill(apartment);
        if (city) await this.cityInput.fill(city);
        if (state) await this.stateInput.fill(state);
        if (zipCode) await this.zipCodeInput.fill(zipCode);
    }

    async submitVerification() {
        await this.submitVerificationButton.click();
        await this.page.waitForTimeout(2000);
    }

    // Complete verification flow methods
    async completeVerificationWithMinimalInfo(companyName: string) {
        await this.clickBeginVerification();
        await this.fillCompanyName(companyName);
        await this.checkNoWebsite();
        await this.submitVerification();
    }

    async completeVerificationWithFullInfo({
        companyName,
        phone,
        website,
        address,
    }: {
        companyName: string;
        phone?: string;
        website?: string;
        address?: {
            line1?: string;
            line2?: string;
            apartment?: string;
            city?: string;
            state?: string;
            zipCode?: string;
        };
    }) {
        await this.clickBeginVerification();
        await this.fillCompanyName(companyName);

        if (phone) await this.fillCompanyPhone(phone);

        if (website) {
            await this.fillCompanyWebsite(website);
        } else {
            await this.checkNoWebsite();
        }

        if (address) {
            await this.fillAddress(address);
        }

        await this.submitVerification();
    }

    // Success modal methods
    async isThankYouMessageVisible(): Promise<boolean> {
        return await this.thankYouHeading.isVisible();
    }

    async getSuccessMessage(): Promise<string> {
        return (await this.successMessage.textContent()) || '';
    }

    async closeVerificationModal() {
        if (await this.closeModalButton.isVisible()) {
            await this.closeModalButton.click();
        } else if (await this.closeDialogButton.isVisible()) {
            await this.closeDialogButton.click();
        }
        await this.page.waitForTimeout(1000);
    }

    async waitForVerificationSuccess() {
        await this.thankYouHeading.waitFor({ state: 'visible', timeout: 10000 });
    }

    // Validation methods
    async verifyWelcomeModal() {
        await this.page.waitForSelector('dialog', { timeout: 10000 });
        await this.welcomeHeading.waitFor({ state: 'visible' });
    }

    async verifyVerificationModal() {
        await this.verificationModal.waitFor({ state: 'visible' });
        await this.verificationHeading.waitFor({ state: 'visible' });
    }

    async verifySuccessState() {
        await this.waitForVerificationSuccess();
        await this.thankYouHeading.waitFor({ state: 'visible' });
        await this.successMessage.waitFor({ state: 'visible' });
    }
}

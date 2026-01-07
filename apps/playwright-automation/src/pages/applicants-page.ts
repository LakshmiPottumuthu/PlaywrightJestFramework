import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

export class ApplicantsPage extends BasePage {
    // Applicant list
    public readonly applicantRows: Locator;
    public readonly applicantNames: Locator;

    // Applicant details
    public readonly applicantName: Locator;
    public readonly applicantEmail: Locator;
    public readonly applicantLocation: Locator;
    public readonly applicantPhone: Locator;
    public readonly coverLetter: Locator;

    // Actions
    public readonly viewDetailsButton: Locator;
    public readonly backToJobButton: Locator;

    constructor(page: Page) {
        super(page);

        // Applicant list
        this.applicantRows = page.locator('[data-testid="applicant-row"], .applicant-row, tbody tr');
        this.applicantNames = page.locator('[data-testid="applicant-name"], .applicant-name');

        // Applicant details
        this.applicantName = page.locator('[data-testid="applicant-detail-name"], .applicant-detail-name, h2');
        this.applicantEmail = page.locator('[data-testid="applicant-email"], .applicant-email');
        this.applicantLocation = page.locator('[data-testid="applicant-location"], .applicant-location');
        this.applicantPhone = page.locator('[data-testid="applicant-phone"], .applicant-phone');
        this.coverLetter = page.locator('[data-testid="cover-letter"], .cover-letter');

        // Actions
        this.viewDetailsButton = page.getByRole('button', { name: /view.*details|details/i }).first();
        this.backToJobButton = page.getByRole('button', { name: /back.*job|back/i });
    }

    async getApplicantCount(): Promise<number> {
        return await this.applicantRows.count();
    }

    async getFirstApplicantName(): Promise<string> {
        return (await this.applicantNames.first().textContent()) || '';
    }

    async clickFirstApplicant(): Promise<void> {
        await this.applicantRows.first().click();
        await this.waitForPageLoad();
    }

    async clickApplicantByName(name: string): Promise<void> {
        await this.page.getByRole('button', { name: new RegExp(name, 'i') }).click();
    }

    async verifyApplicantInDialog(expectedData: { name: string; location: string; email: string }): Promise<void> {
        const dialog = this.page.getByRole('dialog');
        await dialog.getByRole('heading', { name: expectedData.name, level: 2 }).waitFor({ state: 'visible' });
        await dialog.getByText(new RegExp(expectedData.location, 'i')).waitFor({ state: 'visible' });
        await dialog.getByText(expectedData.email).waitFor({ state: 'visible' });
        await dialog.getByText(/Cover Letter/i).waitFor({ state: 'visible' });
    }

    async closeApplicantDialog(): Promise<void> {
        await this.page.getByRole('dialog').getByRole('button', { name: 'Close dialog' }).click();
    }

    async viewAndVerifyApplicant(
        applicantName: string,
        expectedData: {
            name: string;
            location: string;
            email: string;
        }
    ): Promise<void> {
        await this.page.waitForURL(/applicants/);
        await this.page.getByRole('heading', { name: /Applicants \(1\)/i }).waitFor({ state: 'visible' });
        await this.clickApplicantByName(applicantName);
        await this.verifyApplicantInDialog(expectedData);
        await this.closeApplicantDialog();
    }

    async clickViewDetails(): Promise<void> {
        await this.viewDetailsButton.click();
        await this.waitForPageLoad();
    }

    async getApplicantDetails(): Promise<{
        name: string;
        email: string;
        location: string;
        phone: string;
        coverLetter: string;
    }> {
        return {
            name: (await this.applicantName.textContent()) || '',
            email: (await this.applicantEmail.textContent()) || '',
            location: (await this.applicantLocation.textContent()) || '',
            phone: (await this.applicantPhone.textContent()) || '',
            coverLetter: (await this.coverLetter.textContent()) || '',
        };
    }

    async verifyApplicantInfo(expectedData: {
        name?: string;
        email?: string;
        location?: string;
        coverLetter?: string;
    }): Promise<void> {
        const actualData = await this.getApplicantDetails();

        if (expectedData.name && !actualData.name.includes(expectedData.name)) {
            throw new Error(`Name mismatch: expected "${expectedData.name}", got "${actualData.name}"`);
        }

        if (expectedData.email && !actualData.email.includes(expectedData.email)) {
            throw new Error(`Email mismatch: expected "${expectedData.email}", got "${actualData.email}"`);
        }

        if (expectedData.location && !actualData.location.includes(expectedData.location)) {
            throw new Error(`Location mismatch: expected "${expectedData.location}", got "${actualData.location}"`);
        }

        if (expectedData.coverLetter && !actualData.coverLetter.includes(expectedData.coverLetter)) {
            throw new Error(`Cover letter mismatch: expected to contain "${expectedData.coverLetter}"`);
        }
    }

    async goBackToJob(): Promise<void> {
        await this.backToJobButton.click();
        await this.waitForPageLoad();
    }
}

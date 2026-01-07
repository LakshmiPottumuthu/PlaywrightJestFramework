import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

export class CandidateJobPage extends BasePage {
    // Job details on Resume Library site
    public readonly jobTitle: Locator;
    public readonly jobLocation: Locator;
    public readonly jobSalary: Locator;
    public readonly jobDescription: Locator;
    public readonly companyName: Locator;

    // Apply section
    public readonly applyButton: Locator;
    public readonly emailInput: Locator;
    public readonly passwordInput: Locator;
    public readonly loginButton: Locator;
    public readonly coverLetterTextarea: Locator;
    public readonly submitApplicationButton: Locator;

    // Application success
    public readonly successMessage: Locator;

    constructor(page: Page) {
        super(page);

        // Job details
        this.jobTitle = page.locator('h1, [data-testid="job-title"]');
        this.jobLocation = page.locator('[data-testid="location"], .location');
        this.jobSalary = page.locator('[data-testid="salary"], .salary');
        this.jobDescription = page.locator('[data-testid="description"], .description, .job-description');
        this.companyName = page.locator('[data-testid="company"], .company-name');

        // Apply section
        this.applyButton = page.getByRole('button', { name: 'Apply Now' }).first();
        this.emailInput = page.getByRole('textbox', { name: /email/i });
        this.passwordInput = page.getByRole('textbox', { name: /password/i });
        this.loginButton = page.getByRole('button', { name: /log in|sign in/i });
        this.coverLetterTextarea = page.getByRole('textbox', { name: /cover letter/i });
        this.submitApplicationButton = page.getByRole('button', { name: /submit.*application|send application/i });

        // Application success
        this.successMessage = page.locator('[data-testid="success"], .success-message, .alert-success');
    }

    async getJobTitle(): Promise<string> {
        return (await this.jobTitle.textContent()) || '';
    }

    async verifyJobDetails(expectedTitle: string): Promise<void> {
        const actualTitle = await this.getJobTitle();
        if (!actualTitle.includes(expectedTitle)) {
            throw new Error(`Job title mismatch: expected to contain "${expectedTitle}", got "${actualTitle}"`);
        }
    }

    async clickApply(): Promise<void> {
        await this.applyButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.applyButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async loginToApply(email: string, password: string): Promise<void> {
        await this.page.getByTestId('header').getByRole('link', { name: 'Log In' }).click();
        await this.page.waitForLoadState();
        await this.page.getByRole('textbox', { name: 'Email Address' }).fill(email);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
        await this.page.waitForLoadState('networkidle');
    }

    async fillCoverLetter(coverLetter: string): Promise<void> {
        const coverLetterBox = this.page.getByRole('textbox', { name: 'Cover letter' });
        await coverLetterBox.waitFor({ state: 'visible', timeout: 30000 });
        await coverLetterBox.clear();
        await coverLetterBox.fill(coverLetter);
    }

    async submitApplication(): Promise<void> {
        await this.page.getByRole('button', { name: 'Send application' }).click();
        await this.page.waitForLoadState('networkidle');
    }
    async applyToJob(email: string, password: string, coverLetter: string): Promise<void> {
        await this.clickApply();
        await this.loginToApply(email, password);
        await this.fillCoverLetter(coverLetter);
        await this.submitApplication();
    }

    async applyAndVerify(email: string, password: string, coverLetter: string, jobTitle: string): Promise<void> {
        await this.page.waitForLoadState('networkidle');
        await this.verifyJobDetails(jobTitle);

        const loginLink = this.page.getByTestId('header').getByRole('link', { name: 'Log In' });
        const isLoginVisible = await loginLink.isVisible().catch(() => false);

        if (isLoginVisible) {
            await loginLink.click();
            await this.page.waitForLoadState('networkidle');
            await this.page.getByRole('textbox', { name: 'Email Address' }).fill(email);
            await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
            await this.page.getByRole('button', { name: 'Login' }).click();
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(2000);
        }

        await this.clickApply();
        await this.fillCoverLetter(coverLetter);
        await this.submitApplication();
        await this.verifyApplicationSuccess();
    }

    async verifyApplicationSuccess(): Promise<void> {
        const errorMessage = this.page.getByText('Application failed!');
        const isErrorVisible = await errorMessage.isVisible().catch(() => false);

        if (isErrorVisible) {
            const errorDetails = await this.page.locator('.alert, [role="alert"]').first().textContent();
            throw new Error(`Application submission failed: ${errorDetails}`);
        }

        await this.page.getByText('Your application has been sent').waitFor({
            state: 'visible',
            timeout: 10000,
        });
    }
}

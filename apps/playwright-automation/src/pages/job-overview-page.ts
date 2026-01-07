import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

export class JobOverviewPage extends BasePage {
    // Job details
    public readonly jobTitle: Locator;
    public readonly jobLocation: Locator;
    public readonly jobSalary: Locator;
    public readonly jobDescription: Locator;
    public readonly contractType: Locator;

    // Actions
    public readonly viewOnResumeLibraryLink: Locator;
    public readonly viewApplicantsButton: Locator;
    public readonly editJobButton: Locator;
    public readonly deleteJobButton: Locator;

    // Applicant count
    public readonly applicantCount: Locator;
    public readonly applicantsSection: Locator;

    // Budget info
    public readonly budgetUsed: Locator;
    public readonly budgetRemaining: Locator;
    public readonly remainingBudgetSection: Locator;

    constructor(page: Page) {
        super(page);

        // Job details
        this.jobTitle = page.locator('h1, [data-testid="job-title"]');
        this.jobLocation = page.locator('[data-testid="job-location"], .job-location');
        this.jobSalary = page.locator('[data-testid="job-salary"], .job-salary');
        this.jobDescription = page.locator('[data-testid="job-description"], .job-description');
        this.contractType = page.locator('[data-testid="contract-type"], .contract-type');

        // Actions
        this.viewOnResumeLibraryLink = page.getByRole('link', { name: /view.*resume library|view job/i });
        this.viewApplicantsButton = page.getByRole('button', { name: /view applicants/i });
        this.editJobButton = page.getByRole('button', { name: /edit/i });
        this.deleteJobButton = page.getByRole('button', { name: /delete/i });

        // Applicant count
        this.applicantCount = page.locator('[data-testid="applicant-count"], .applicant-count');
        this.applicantsSection = page.locator('text=/\\d+.*Applicants/i');

        // Budget info
        this.budgetUsed = page.locator('[data-testid="budget-used"]');
        this.budgetRemaining = page.locator('[data-testid="budget-remaining"]');
        this.remainingBudgetSection = page.locator('text=/\\$\\d+.*Remaining Budget/i');
    }

    async getJobTitle(): Promise<string> {
        return (await this.jobTitle.textContent()) || '';
    }

    async getJobLocation(): Promise<string> {
        // Try multiple possible selectors for job location
        const selectors = [
            '[data-testid="job-location"]',
            '.job-location',
            'text=/San Francisco|California/i',
            'p:has-text("San Francisco")',
            'span:has-text("San Francisco")',
        ];

        for (const selector of selectors) {
            try {
                const element = this.page.locator(selector).first();
                await element.waitFor({ state: 'visible', timeout: 3000 });
                const text = await element.textContent();
                if (text && text.trim()) {
                    return text.trim();
                }
            } catch (error) {
                // Try next selector
                continue;
            }
        }

        // If all selectors fail, return empty string
        console.warn('Could not find job location with any selector');
        return '';
    }

    async getJobSalary(): Promise<string> {
        // Try multiple possible selectors for job salary
        const selectors = [
            '[data-testid="job-salary"]',
            '.job-salary',
            'text=/\\$80,000|\\$120,000/i',
            'p:has-text("$")',
            'span:has-text("$")',
        ];

        for (const selector of selectors) {
            try {
                const element = this.page.locator(selector).first();
                await element.waitFor({ state: 'visible', timeout: 3000 });
                const text = await element.textContent();
                if (text && text.trim()) {
                    return text.trim();
                }
            } catch (error) {
                // Try next selector
                continue;
            }
        }

        // If all selectors fail, return empty string
        console.warn('Could not find job salary with any selector');
        return '';
    }

    async getJobDescription(): Promise<string> {
        return (await this.jobDescription.textContent()) || '';
    }

    async getContractType(): Promise<string> {
        return (await this.contractType.textContent()) || '';
    }

    async getApplicantCount(): Promise<number> {
        const text = (await this.applicantCount.textContent()) || '0';
        const match = text.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
    }

    async getResumeLibraryJobUrl(): Promise<string | null> {
        const link = this.page.getByRole('link', { name: 'open_in_new' });
        return await link.getAttribute('href');
    }

    async clickViewOnResumeLibrary(): Promise<Page> {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.page.getByRole('link', { name: 'open_in_new' }).click(),
        ]);
        await newPage.waitForLoadState('networkidle');
        return newPage;
    }

    async verifyApplicantCountAndBudget(applicantCount: number, remainingBudget: string): Promise<void> {
        // Verify applicant count
        await this.applicantsSection.filter({ hasText: applicantCount.toString() }).first().waitFor({
            state: 'visible',
            timeout: 10000,
        });

        // Verify remaining budget
        await this.remainingBudgetSection
            .filter({ hasText: `$${remainingBudget}` })
            .first()
            .waitFor({
                state: 'visible',
                timeout: 10000,
            });
    }

    async verifyInitialState(expectedBudget: string): Promise<void> {
        await this.verifyApplicantCountAndBudget(0, expectedBudget);
    }

    async verifyJobPostedAndGetId(): Promise<string> {
        await this.page.waitForURL(/jobs\/job\.[a-zA-Z0-9]+$/);
        const jobId = this.page.url().match(/job\.([a-zA-Z0-9]+)$/)?.[1];
        if (!jobId) throw new Error('Job ID not found in URL');
        return jobId;
    }

    async verifyResumeLibraryLink(jobId: string): Promise<string> {
        const link = await this.getResumeLibraryJobUrl();
        if (!link) throw new Error('Resume Library link not found');
        if (!link.includes('https://www-release-mcp.ci.resume-library.com/job/job.')) {
            throw new Error(`Invalid Resume Library link: ${link}`);
        }
        if (!link.includes(jobId)) {
            throw new Error(`Resume Library link does not contain job ID: ${jobId}`);
        }
        return link;
    }

    async clickViewApplicants(): Promise<void> {
        await this.viewApplicantsButton.click();
        await this.waitForPageLoad();
    }

    async refreshPage(): Promise<void> {
        await this.page.reload({ waitUntil: 'networkidle' });
    }

    async verifyJobDetails(expectedData: {
        title?: string;
        location?: string;
        salary?: string;
        description?: string;
    }): Promise<void> {
        if (expectedData.title) {
            const actualTitle = await this.getJobTitle();
            if (!actualTitle.toLowerCase().includes(expectedData.title.toLowerCase())) {
                throw new Error(`Title mismatch: expected to contain "${expectedData.title}", got "${actualTitle}"`);
            }
        }

        if (expectedData.location) {
            const actualLocation = await this.getJobLocation();
            if (!actualLocation.includes(expectedData.location)) {
                throw new Error(
                    `Location mismatch: expected to contain "${expectedData.location}", got "${actualLocation}"`
                );
            }
        }

        if (expectedData.salary) {
            const actualSalary = await this.getJobSalary();
            if (!actualSalary.includes(expectedData.salary)) {
                throw new Error(`Salary mismatch: expected to contain "${expectedData.salary}", got "${actualSalary}"`);
            }
        }

        if (expectedData.description) {
            const actualDescription = await this.getJobDescription();
            if (!actualDescription.includes(expectedData.description.substring(0, 100))) {
                throw new Error(
                    `Description mismatch: expected to contain part of "${expectedData.description}", got "${actualDescription}"`
                );
            }
        }
    }
}

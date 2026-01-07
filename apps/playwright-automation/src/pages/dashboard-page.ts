import { TEST_CONFIG } from '@fixtures/test-data';
import { MainHeader } from '@pages/components/main-header';
import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

/**
 * Dashboard Page Object Model
 * Handles jobs page functionality (jobs list, navigation, user menu, etc.)
 * Note: Verification modal functionality moved to VerificationModalPage
 */
export class DashboardPage extends BasePage {
    // User menu elements
    readonly postJobButton: Locator;
    //Header elements moved to a reusable MainHeader component
    readonly header: MainHeader;

    // Jobs table
    readonly jobsTable: Locator;
    readonly jobRows: Locator;
    readonly jobTitles: Locator;

    // Table columns
    readonly titleColumn: Locator;
    readonly applicantsColumn: Locator;
    readonly budgetColumn: Locator;
    readonly statusColumn: Locator;

    // Search and filter
    readonly searchInput: Locator;
    readonly filterDropdown: Locator;

    constructor(page: Page) {
        super(page);

        // User menu elements
        this.postJobButton = page.getByRole('link', { name: /Post a job|new job/i }).first();
        this.header = new MainHeader(page);

        // Jobs table
        this.jobsTable = page.locator('table, [data-testid="jobs-table"]');
        this.jobRows = page.locator('tbody tr, [data-testid="job-row"]');
        this.jobTitles = page.locator('td:first-child, [data-testid="job-title-cell"]');

        // Table columns
        this.titleColumn = page.locator('th:has-text("Title"), th:has-text("Job")');
        this.applicantsColumn = page.locator('th:has-text("Applicants")');
        this.budgetColumn = page.locator('th:has-text("Budget")');
        this.statusColumn = page.locator('th:has-text("Status")');

        // Search and filter
        this.searchInput = page.getByRole('textbox', { name: /search/i });
        this.filterDropdown = page.getByRole('combobox', { name: /filter/i });
    }

    // Navigation methods
    async navigateToJobsList(): Promise<void> {
        await this.goto('/jobs');
        await this.waitForPageLoad();
    }

    async isOnDashboard(): Promise<boolean> {
        return TEST_CONFIG.DASHBOARD_URL_PATTERN.test(this.page.url());
    }

    // User menu methods
    async signOut() {
        const userMenu = await this.header.openUserMenu();

        await this.page.waitForTimeout(1000);

        // Click sign out button
        await userMenu.signOutButton.click();
        await this.waitForPageLoad();
    }

    async verifyUserIsLoggedIn(): Promise<boolean> {
        return (
            (await this.isOnDashboard()) &&
            ((await this.header.userInitialsButton.isVisible()) || (await this.header.menuButton.isVisible()))
        );
    }

    async getWelcomeMessage(): Promise<string> {
        const welcomeHeading = this.page.getByRole('heading', { name: /Welcome,/i });
        return (await welcomeHeading.textContent()) || '';
    }

    // Job posting actions
    async clickPostJob() {
        await this.postJobButton.click();
        await this.waitForPageLoad();
    }

    // Jobs table methods
    async getJobCount(): Promise<number> {
        return await this.jobRows.count();
    }

    async findJobByTitle(title: string): Promise<Locator | null> {
        const rows = await this.jobRows.all();

        for (const row of rows) {
            const rowText = await row.textContent();
            if (rowText && rowText.includes(title)) {
                return row;
            }
        }

        return null;
    }

    async getJobDetails(jobTitle: string): Promise<{
        title: string;
        applicants: number;
        budgetUsed: string;
        budgetTotal: string;
        status: string;
    } | null> {
        const jobRow = await this.findJobByTitle(jobTitle);

        if (!jobRow) {
            return null;
        }

        const cells = await jobRow.locator('td').all();
        const cellTexts = await Promise.all(cells.map((cell) => cell.textContent()));

        // Parse budget text like "40 out of 50$" or "$40 / $50"
        const budgetText = cellTexts.find((text) => text && (text.includes('$') || text.includes('out of'))) || '';
        const budgetMatch = budgetText.match(/(\d+).*?(\d+)/);

        const applicantsText = cellTexts.find((text) => text && /^\d+$/.test(text.trim())) || '0';

        return {
            title: cellTexts[0] || '',
            applicants: parseInt(applicantsText, 10) || 0,
            budgetUsed: budgetMatch ? budgetMatch[1] : '0',
            budgetTotal: budgetMatch ? budgetMatch[2] : '0',
            status: cellTexts[cellTexts.length - 1] || '',
        };
    }

    async clickJob(jobTitle: string): Promise<void> {
        const jobRow = await this.findJobByTitle(jobTitle);

        if (!jobRow) {
            throw new Error(`Job with title "${jobTitle}" not found`);
        }

        await jobRow.click();
        await this.waitForPageLoad();
    }

    async verifyJobInList(
        jobTitle: string,
        expectedData: {
            applicants?: number;
            budgetUsed?: number;
            budgetTotal?: number;
        }
    ): Promise<void> {
        const jobDetails = await this.getJobDetails(jobTitle);

        if (!jobDetails) {
            throw new Error(`Job "${jobTitle}" not found in jobs list`);
        }

        if (expectedData.applicants !== undefined && jobDetails.applicants !== expectedData.applicants) {
            throw new Error(
                `Applicant count mismatch for "${jobTitle}": expected ${expectedData.applicants}, got ${jobDetails.applicants}`
            );
        }

        if (expectedData.budgetUsed !== undefined && parseInt(jobDetails.budgetUsed, 10) !== expectedData.budgetUsed) {
            throw new Error(
                `Budget used mismatch for "${jobTitle}": expected ${expectedData.budgetUsed}, got ${jobDetails.budgetUsed}`
            );
        }

        if (
            expectedData.budgetTotal !== undefined &&
            parseInt(jobDetails.budgetTotal, 10) !== expectedData.budgetTotal
        ) {
            throw new Error(
                `Total budget mismatch for "${jobTitle}": expected ${expectedData.budgetTotal}, got ${jobDetails.budgetTotal}`
            );
        }
    }

    async verifyJobRowDetails(
        jobTitle: string,
        expectedData: {
            location?: string;
            type?: string;
            applicants?: number;
            budgetUsed?: string;
            budgetTotal?: string;
            cpa?: string;
        }
    ): Promise<void> {
        const jobRow = await this.findJobByTitle(jobTitle);
        if (!jobRow) throw new Error(`Job "${jobTitle}" not found`);

        if (expectedData.location) {
            await jobRow.getByText(expectedData.location).waitFor({ state: 'visible' });
        }

        if (expectedData.type) {
            await jobRow.getByText(expectedData.type).waitFor({ state: 'visible' });
        }

        if (expectedData.applicants !== undefined) {
            await jobRow.getByText(expectedData.applicants.toString()).waitFor({ state: 'visible' });
        }

        if (expectedData.budgetUsed) {
            await jobRow.getByText(`$${expectedData.budgetUsed}`).waitFor({ state: 'visible' });
        }

        if (expectedData.budgetTotal) {
            await jobRow.getByText(`$${expectedData.budgetTotal}`).waitFor({ state: 'visible' });
        }

        if (expectedData.cpa) {
            await jobRow.getByText(`$${expectedData.cpa}`).waitFor({ state: 'visible' });
        }
    }

    // Search and filter methods
    async searchJobs(searchTerm: string): Promise<void> {
        await this.searchInput.fill(searchTerm);
        await this.page.waitForTimeout(500); // Wait for search to filter
    }
}

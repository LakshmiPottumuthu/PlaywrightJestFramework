import { SelectJobTableRow } from '@pages/campaign-management/create/components/select-job-table-row';
import { CreateCampaignCommonStepsBasePage } from '@pages/campaign-management/create/create-campaign-common-steps-base-page';
import { CampaignBudgetManualStep3Page } from '@pages/campaign-management/create/step3-campaign-budget-page';
import { Locator, Page } from '@playwright/test';

export class Step2ManualJobsPage extends CreateCampaignCommonStepsBasePage {
    readonly availableJobsCountLabel: Locator;
    readonly draftJobsTableRows: Locator;
    readonly draftJobsTableHeaderRow: Locator;
    readonly selectAllJobsCheckbox: Locator;

    readonly exitToMyJobsButton: Locator;

    readonly pricingAndBudgetButton: Locator;

    constructor(page: Page) {
        super(page);
        this.availableJobsCountLabel = page.getByText('Available jobs');
        this.draftJobsTableRows = page.getByRole('table').getByRole('row');
        this.draftJobsTableHeaderRow = this.draftJobsTableRows.first();
        this.selectAllJobsCheckbox = page.getByRole('checkbox', { name: 'Select all' });
        this.exitToMyJobsButton = page.getByRole('link', { name: 'Exit to My Jobs' });

        this.pricingAndBudgetButton = page.getByRole('button', { name: 'Pricing & Budget' });
    }

    getDraftJobsTableHeaderCell(headerName: DraftJobHeaderName): Locator {
        return this.draftJobsTableHeaderRow.getByRole('columnheader', { name: headerName });
    }

    getJobRowDetailsByIndex(rowIndex: number): SelectJobTableRow {
        const rowLocator = this.draftJobsTableRows.nth(rowIndex + 1); // +1 to skip header row
        return new SelectJobTableRow(rowLocator);
    }

    getJobRowDetailsByTitle(jobTitle: string): SelectJobTableRow {
        const rowLocator = this.draftJobsTableRows.filter({ hasText: jobTitle }).first();
        return new SelectJobTableRow(rowLocator);
    }

    async selectJobRowByTitle(jobTitle: string) {
        return this.getJobRowDetailsByTitle(jobTitle).rowCheckbox.check({ force: true });
    }

    async selectAllJobs() {
        await this.selectAllJobsCheckbox.check({ force: true });
    }

    async getSelectedJobs(): Promise<SelectJobTableRow[]> {
        const selectedRows = this.draftJobsTableRows.filter({
            has: this.page.getByRole('checkbox', { name: 'Select row', checked: true }),
        });

        const selectedJob: SelectJobTableRow[] = [];
        for (let rowLocator of await selectedRows.all()) {
            selectedJob.push(new SelectJobTableRow(rowLocator));
        }
        return selectedJob;
    }

    async submitStep() {
        await this.pricingAndBudgetButton.click();
        return new CampaignBudgetManualStep3Page(this.page);
    }
}
export type DraftJobHeaderName = 'Select all' | 'Job Title' | 'Ref' | 'Status';

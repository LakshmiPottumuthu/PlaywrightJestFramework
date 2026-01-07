import { CampaignDashboardPage } from '@pages/campaign-management/campaign-dashboard-page';
import { JobBudgetTableRow } from '@pages/campaign-management/create/components/job-budget-table-row';
import { CreateCampaignCommonStepsBasePage } from '@pages/campaign-management/create/create-campaign-common-steps-base-page';
import { Locator, Page } from '@playwright/test';

abstract class CampaignBudgetStep3BasePage extends CreateCampaignCommonStepsBasePage {
    readonly totalBudgetInput: Locator;
    readonly dailyBudgetInput: Locator;
    readonly pricingModelRadioGroup: Locator;

    readonly launchCampaignButton: Locator;

    protected constructor(page: Page) {
        super(page);

        this.totalBudgetInput = page.getByRole('textbox', { name: 'e.g 5,000' });
        this.dailyBudgetInput = page.getByRole('textbox', { name: 'e.g 250' });
        this.pricingModelRadioGroup = page.getByRole('radiogroup');

        this.launchCampaignButton = page.getByRole('button', { name: 'Launch Campaign' });
    }

    async fillTotalBudget(amount: string) {
        await super.fillInput(this.totalBudgetInput, amount);
        await this.totalBudgetInput.blur();
    }

    async getTotalBudgetValidation() {
        return await this.getValidationMessage(this.totalBudgetInput);
    }

    async fillDailyBudget(amount: string) {
        await super.fillInput(this.dailyBudgetInput, amount);
        await this.dailyBudgetInput.blur();
    }

    async getDailyBudgetValidation() {
        return await this.getValidationMessage(this.dailyBudgetInput);
    }

    getPricingModelOption(modelName: PricingModelOption): Locator {
        return this.pricingModelRadioGroup.locator('label[for]').filter({ hasText: modelName });
    }

    async selectPricingModel(modelName: PricingModelOption) {
        await this.getPricingModelOption(modelName).check();
    }

    getSelectedPricingModel(): Locator {
        return this.pricingModelRadioGroup
            .locator('label[for]')
            .filter({ has: this.page.getByRole('radio', { checked: true }) })
            .first();
    }

    async submitStep() {
        await this.launchCampaignButton.click();
        return new CampaignDashboardPage(this.page);
    }
}

type PricingModelOption = 'CPA (Cost Per Application)' | 'CPC (Cost Per Click)';

export class CampaignBudgetFeedStep3Page extends CampaignBudgetStep3BasePage {
    constructor(page: Page) {
        super(page);
    }
}

export class CampaignBudgetManualStep3Page extends CampaignBudgetStep3BasePage {
    readonly defaultBidInput: Locator;
    readonly jobBudgetTableRows: Locator;

    constructor(page: Page) {
        super(page);
        this.defaultBidInput = page.getByRole('textbox', { name: 'e.g 5.00' });
        this.jobBudgetTableRows = page.getByRole('table').getByRole('row');
    }

    async fillDefaultBid(amount: string) {
        await super.fillInput(this.defaultBidInput, amount);
        await this.defaultBidInput.blur();
    }

    async getDefaultBidValidation() {
        return await this.getValidationMessage(this.defaultBidInput);
    }

    getJobBudgetRowByIndex(rowIndex: number): JobBudgetTableRow {
        const rowLocator = this.jobBudgetTableRows.nth(rowIndex + 1); // +1 to skip header row
        return new JobBudgetTableRow(rowLocator);
    }

    getJobBudgetRowByTitle(jobTitle: string): JobBudgetTableRow {
        const rowLocator = this.jobBudgetTableRows.filter({ hasText: jobTitle }).first();
        return new JobBudgetTableRow(rowLocator);
    }
}

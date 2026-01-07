import { test } from '@fixtures/campaign/create-step3-manual.fixture';
import { CAMPAIGN_STEP_NAMES } from '@pages/campaign-management/create/components/create-campaign-footer-component';
import { JobBudgetTableRow } from '@pages/campaign-management/create/components/job-budget-table-row';
import { CampaignBudgetManualStep3Page } from '@pages/campaign-management/create/step3-campaign-budget-page';
import { expect } from '@playwright/test';
import { JobDataMock } from '@utils/mocks/job-api-mock';

/**
 * Atomic tests for Step 3 - Create Campaign Budget Manual Added Draft Jobs page
 */
test.describe('Create Campaign Step 3 - Campaign Budget Manual Added Draft Jobs ', () => {
    let campaignName: string;
    let draftJobsData: JobDataMock[];
    let step3Page: CampaignBudgetManualStep3Page;

    test.beforeEach(async ({ generatedCampaignName, draftSelectedJobs, campaignBudgetManualStep3Page }) => {
        campaignName = generatedCampaignName;
        draftJobsData = draftSelectedJobs;
        step3Page = campaignBudgetManualStep3Page;
    });

    test('Saved Campaign and Jobs count are displayed', async () => {
        await expect(step3Page.formSubTitle).toHaveText(new RegExp(`${campaignName}/|${draftJobsData.length} Jobs$`));
        await expect(step3Page.stepsFooterComponent.priorNextStepLabel).toHaveText('$ -');
        await expect(step3Page.stepsFooterComponent.secondaryNextStepLabel).toHaveText(
            `will be allocated to ${campaignName}`
        );
    });

    test('Display current step state in the footer component', async () => {
        const stepsFooterComponent = step3Page.stepsFooterComponent;
        await expect(stepsFooterComponent.allStepsLabels).toHaveCount(3);
        await expect.soft(stepsFooterComponent.campaignDetailsLabel).toBeVisible();
        await expect.soft(stepsFooterComponent.addJobsLabel).toBeVisible();
        await expect.soft(stepsFooterComponent.budgetAndPricingLabel).toBeVisible();

        await expect
            .soft(stepsFooterComponent.getCurrentStep())
            .toHaveText(CAMPAIGN_STEP_NAMES.STEP3_BUDGET_AND_PRICING);
        await expect.soft(stepsFooterComponent.getNotCompletedSteps()).toHaveCount(0);
        await expect
            .soft(stepsFooterComponent.getCompletedSteps())
            .toHaveText([CAMPAIGN_STEP_NAMES.STEP1_CAMPAIGN_DETAILS, CAMPAIGN_STEP_NAMES.STEP2_ADD_JOBS]);

        await expect(step3Page.launchCampaignButton).toBeVisible();
    });

    test('Total Campaign Budget - valid value', async () => {
        await step3Page.fillTotalBudget('1999.9');
        await expect(step3Page.totalBudgetInput).toHaveValue('1,999.90');
        await expect(step3Page.stepsFooterComponent.priorNextStepLabel).toHaveText('$1999.90 total');
    });

    test('Total Campaign Budget - invalid values', async () => {
        // Zero value
        await step3Page.fillTotalBudget('0');
        let validationMessage = await step3Page.getTotalBudgetValidation();
        expect(validationMessage).toBe('Please provide a campaign budget');

        // Huge value
        await step3Page.fillTotalBudget('10000000000');
        validationMessage = await step3Page.getTotalBudgetValidation();
        expect(validationMessage).toBe('Must be less than 999999.99');
    });

    test('Daily Budget - valid value', async () => {
        await step3Page.fillDailyBudget('1000');
        await step3Page.fillTotalBudget('50000');
        await expect(step3Page.dailyBudgetInput).toHaveValue('1,000.00');
    });

    test('Daily Budget - invalid values', async () => {
        await step3Page.fillDailyBudget('500');

        await step3Page.fillTotalBudget('499');
        let validationMessage = await step3Page.getDailyBudgetValidation();
        expect(validationMessage).toBe('Daily budget must be less than total budget');

        // Non-numeric value
        await step3Page.fillDailyBudget('-+/');
        await expect(step3Page.dailyBudgetInput).toHaveValue('');
    });

    test('Default Bid - valid value', async () => {
        await step3Page.fillDefaultBid('0.5');
        await expect(step3Page.defaultBidInput).toHaveValue('0.50');

        await step3Page.fillDefaultBid('0.987');
        await expect(step3Page.defaultBidInput).toHaveValue('0.98');
    });

    test('Default Bid - invalid values', async () => {
        await step3Page.fillTotalBudget('1000'); //to avoid total budget validation
        await step3Page.fillDefaultBid('abc');
        let validationMessage = await step3Page.getDefaultBidValidation();
        expect(validationMessage).toBe('This field is required. Please provide a baseline bid for your campaign jobs');
        await expect(step3Page.defaultBidInput).toHaveValue('');

        await step3Page.selectPricingModel('CPA (Cost Per Application)');
        await step3Page.fillDefaultBid('0.49');
        validationMessage = await step3Page.getDefaultBidValidation();
        expect(validationMessage).toBe('Minimum bid for CPA jobs is $0.50');

        await step3Page.selectPricingModel('CPC (Cost Per Click)');
        await step3Page.fillDefaultBid('0.04');
        validationMessage = await step3Page.getDefaultBidValidation();
        expect(validationMessage).toBe('Minimum bid for CPC jobs is $0.05');
    });

    test('Pricing Model options should define the default Bid', async () => {
        await expect(step3Page.getPricingModelOption('CPA (Cost Per Application)')).toBeEnabled();
        await expect(step3Page.getPricingModelOption('CPC (Cost Per Click)')).toBeEnabled();

        await expect(step3Page.getSelectedPricingModel()).toHaveText(/CPA \(Cost Per Application\)/);
        await expect.soft(step3Page.defaultBidInput, 'CPA - default Bid').toHaveValue('5.00');

        await step3Page.selectPricingModel('CPC (Cost Per Click)');
        await expect(step3Page.getSelectedPricingModel()).toHaveText(/CPC \(Cost Per Click\)/);
        await expect.soft(step3Page.defaultBidInput, 'CPC - default Bid').toHaveValue('0.50');
    });

    test('Job Budget table - displays selected draft jobs', async () => {
        await expect(step3Page.jobBudgetTableRows).toHaveCount(draftJobsData.length + 1); // +1 for the header row
        for (const job of draftJobsData) {
            let jobBudgetRowByTitle: JobBudgetTableRow = step3Page.getJobBudgetRowByTitle(job.title);
            await expect.soft(jobBudgetRowByTitle.jobTitleCell).toHaveText(job.title);
            await expect
                .soft(jobBudgetRowByTitle.locationLabel)
                .toHaveText(new RegExp(`${job.location.name}, ${job.location.state}`));
            await expect.soft(jobBudgetRowByTitle.bidValueInput).toHaveValue('$5.00');
            // TODO: Uncomment Ref column check when the RP-1047 is ready
            // await expect.soft(jobBudgetRowByTitle.referenceCell).toHaveText(job.refID);
        }
    });

    test('Should update all Job Bids when Default Bid is changed by Pricing Model', async () => {
        const jobBudgetRows = await step3Page.jobBudgetTableRows.all();
        const totalJobs = jobBudgetRows.length - 1; // -1 to exclude header row

        await step3Page.selectPricingModel('CPC (Cost Per Click)');
        for (let i = 0; i < totalJobs; i++) {
            const jobBudgetRow = step3Page.getJobBudgetRowByIndex(i);
            await expect
                .soft(jobBudgetRow.bidValueInput, `Job Row ${i + 1} Bid after CPC selection`)
                .toHaveValue('$0.50');
        }

        await step3Page.selectPricingModel('CPA (Cost Per Application)');
        for (let i = 0; i < totalJobs; i++) {
            const jobBudgetRow = step3Page.getJobBudgetRowByIndex(i);
            await expect
                .soft(jobBudgetRow.bidValueInput, `Job Row ${i + 1} Bid after CPA selection`)
                .toHaveValue('$5.00');
        }
    });

    test('Changing Default Bid should update all Job Bids', async () => {
        const jobBudgetRows = await step3Page.jobBudgetTableRows.all();
        const totalJobs = jobBudgetRows.length - 1; // -1 to exclude header row

        await step3Page.fillDefaultBid('0.5');
        for (let i = 0; i < totalJobs; i++) {
            const jobBudgetRow = step3Page.getJobBudgetRowByIndex(i);
            await expect
                .soft(jobBudgetRow.bidValueInput, `Job Row ${i + 1} Bid after Default Bid change`)
                .toHaveValue('$0.50');
        }
    });

    test('Changed Job Bid should not be affected by Default Bid', async () => {
        const jobBudgetRows = await step3Page.jobBudgetTableRows.all();
        const totalJobs = jobBudgetRows.length - 1; // -1 to exclude header row

        // Change the bid of the first job
        const firstJobRow = step3Page.getJobBudgetRowByIndex(0);
        await firstJobRow.fillBidValue('10.0');
        // Change Default Bid after modifying the first job bid
        await step3Page.fillDefaultBid('1.0');

        // First job bid remains unchanged
        await expect(firstJobRow.bidValueInput).toHaveValue('$10.00');
        // Verify other job bids are updated to new Default Bid
        for (let i = 1; i < totalJobs; i++) {
            const jobBudgetRow = step3Page.getJobBudgetRowByIndex(i);
            await expect
                .soft(jobBudgetRow.bidValueInput, `Job Row ${i + 1} Bid after Default Bid change`)
                .toHaveValue('$1.00');
        }
    });

    test('Individual Job Bid should not accept under minimum value', async () => {
        const firstJobRow = step3Page.getJobBudgetRowByIndex(0);
        await step3Page.selectPricingModel('CPC (Cost Per Click)');
        await firstJobRow.fillBidValue('0.04');
        expect(await firstJobRow.isBidValueInvalid()).toBeTruthy();

        await step3Page.selectPricingModel('CPA (Cost Per Application)');
        await firstJobRow.fillBidValue('0.49');
        expect(await firstJobRow.isBidValueInvalid()).toBeTruthy();
    });
});

import { test } from '@fixtures/campaign/create-step3-feed.fixture';
import { CAMPAIGN_STEP_NAMES } from '@pages/campaign-management/create/components/create-campaign-footer-component';
import { CampaignBudgetFeedStep3Page } from '@pages/campaign-management/create/step3-campaign-budget-page';
import { expect } from '@playwright/test';

/**
 * Atomic tests for Step 3 - Create Campaign Budget Feed page
 */
test.describe('Create Campaign Step 3 - Campaign Budget Feed', () => {
    let campaignName: string;
    let feedName: string;
    let step3Page: CampaignBudgetFeedStep3Page;

    test.beforeEach(async ({ generatedCampaignName, selectedFeed, campaignBudgetFeedStep3Page }) => {
        campaignName = generatedCampaignName;
        feedName = selectedFeed;
        step3Page = campaignBudgetFeedStep3Page;
    });

    test('Saved Campaign and Feed source are displayed', async () => {
        const sanitizedFeedName = feedName.replace('(', '\\(').replace(')', '\\)');
        await expect(step3Page.formSubTitle).toHaveText(new RegExp(`${campaignName}/|${sanitizedFeedName}$`));
        await expect(step3Page.stepsFooterComponent.priorNextStepLabel).toHaveText('$ -');
        await expect(step3Page.stepsFooterComponent.secondaryNextStepLabel).toHaveText(
            `will be allocated to ${campaignName}`
        );
    });

    test('Display current step state in the footer component', async () => {
        const stepsFooterComponent = step3Page.stepsFooterComponent;
        await expect(stepsFooterComponent.allStepsLabels).toHaveCount(3);
        await expect.soft(stepsFooterComponent.campaignDetailsLabel).toBeVisible();
        await expect.soft(stepsFooterComponent.configurationLabel).toBeVisible();
        await expect.soft(stepsFooterComponent.budgetAndPricingLabel).toBeVisible();

        await expect
            .soft(stepsFooterComponent.getCurrentStep())
            .toHaveText(CAMPAIGN_STEP_NAMES.STEP3_BUDGET_AND_PRICING);
        await expect.soft(stepsFooterComponent.getNotCompletedSteps()).toHaveCount(0);
        await expect
            .soft(stepsFooterComponent.getCompletedSteps())
            .toHaveText([CAMPAIGN_STEP_NAMES.STEP1_CAMPAIGN_DETAILS, CAMPAIGN_STEP_NAMES.STEP2_CONFIGURATION]);

        await expect(step3Page.launchCampaignButton).toBeVisible();
    });

    test('Total Campaign Budget - valid value', async () => {
        await step3Page.fillTotalBudget('5000');
        await expect(step3Page.totalBudgetInput).toHaveValue('5,000.00');
        await expect(step3Page.stepsFooterComponent.priorNextStepLabel).toHaveText('$5000.00 total');
    });

    test('Total Campaign Budget - invalid values', async () => {
        // Non-numeric value
        await step3Page.fillTotalBudget('abc');
        let validationMessage = await step3Page.getTotalBudgetValidation();
        expect(validationMessage).toBe('Please provide a campaign budget');

        // Huge value
        await step3Page.fillTotalBudget('10000000000');
        validationMessage = await step3Page.getTotalBudgetValidation();
        expect(validationMessage).toBe('Must be less than 999999.99');
    });

    test('Daily Budget - valid value', async () => {
        await step3Page.fillTotalBudget('50000');
        await step3Page.fillDailyBudget('1000');
        await expect(step3Page.dailyBudgetInput).toHaveValue('1,000.00');
    });

    test('Daily Budget - invalid values', async () => {
        await step3Page.fillTotalBudget('500');

        await step3Page.fillDailyBudget('500.01');
        let validationMessage = await step3Page.getDailyBudgetValidation();
        expect(validationMessage).toBe('Daily budget must be less than total budget');

        // Non-numeric value
        await step3Page.fillDailyBudget('abc');
        await expect(step3Page.dailyBudgetInput).toHaveValue('');
    });

    test('Pricing Model - only CPA is available', async () => {
        await expect(step3Page.getSelectedPricingModel()).toHaveText(/CPA \(Cost Per Application\)/);
        await expect(step3Page.getPricingModelOption('CPC (Cost Per Click)')).toBeDisabled();
    });
});

import { BasePage as BaseComponent } from '@pages/base-page';
import { Locator, Page } from '@playwright/test';

export class CreateCampaignFooterComponent extends BaseComponent {
    readonly allStepsLabels: Locator;
    readonly campaignDetailsLabel: Locator;
    readonly configurationLabel: Locator;
    readonly addJobsLabel: Locator;
    readonly budgetAndPricingLabel: Locator;

    readonly priorNextStepLabel: Locator;
    readonly secondaryNextStepLabel: Locator;

    constructor(page: Page) {
        super(page);

        this.allStepsLabels = page.locator("footer div:has(>div[class*='font-'])");
        this.campaignDetailsLabel = page.locator('footer span').filter({ hasText: 'Campaign Details' });
        this.configurationLabel = page.locator('footer span').filter({ hasText: 'Configuration' });
        this.addJobsLabel = page.locator('footer *:not(button)>span').filter({ hasText: 'Add Jobs' });
        this.budgetAndPricingLabel = page.locator('footer span').filter({ hasText: 'Budget & Pricing' });

        this.priorNextStepLabel = page.locator('footer .text-right span:first-child');
        this.secondaryNextStepLabel = page.locator('footer .text-right span:last-child');
    }

    getCurrentStep(): Locator {
        return this.allStepsLabels.locator('.font-semibold span').first();
    }

    getNotCompletedSteps(): Locator {
        return this.allStepsLabels.locator('.font-normal span');
    }

    getCompletedSteps(): Locator {
        return this.allStepsLabels.locator('.font-regular span');
    }
}

export const CAMPAIGN_STEP_NAMES = {
    STEP1_CAMPAIGN_DETAILS: 'Campaign Details',
    STEP2_ADD_JOBS: 'Add Jobs',
    STEP2_CONFIGURATION: 'Configuration',
    STEP3_BUDGET_AND_PRICING: 'Budget & Pricing',
};

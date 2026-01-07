import { TEST_CONFIG } from '@fixtures/test-data';
import { CreateCampaignCommonStepsBasePage } from '@pages/campaign-management/create/create-campaign-common-steps-base-page';
import { Step2FeedConfigurationPage } from '@pages/campaign-management/create/step2-feed-configuration-page';
import { Step2ManualJobsPage } from '@pages/campaign-management/create/step2-manual-jobs-page';
import { Locator, Page } from '@playwright/test';

abstract class CreateCampaignStep1BasePage extends CreateCampaignCommonStepsBasePage {
    readonly pagePath: string;

    readonly campaignNameInput: Locator;
    readonly campaignNameHintLabel: Locator;
    readonly campaignNameError: Locator;

    protected constructor(page: Page, pagePath: string) {
        super(page);
        this.pagePath = pagePath;

        this.campaignNameInput = page.getByRole('textbox', { name: 'Campaign Name' });
        this.campaignNameHintLabel = page.locator('#input-name-helper');
        this.campaignNameError = page.locator('#input-name-error');
    }

    async navigateToPage() {
        await super.goto(this.pagePath);
    }

    async fillCampaignName(campaignName: string = 'Auto Test Campaign Name') {
        await super.fillInput(this.campaignNameInput, campaignName);
        await this.campaignNameInput.blur();
    }

    async getCampaignNameError() {
        await super.verifyElementVisible(this.campaignNameError);
        return await this.campaignNameError.textContent();
    }

    async getCampaignNameHintLabel() {
        await super.verifyElementVisible(this.campaignNameHintLabel);
        return await this.campaignNameHintLabel.textContent();
    }
}

export class Step1FeedCampaignDetailsPage extends CreateCampaignStep1BasePage {
    readonly configureFeedButton: Locator;
    readonly feedFlowIcon: Locator;
    constructor(page: Page) {
        super(page, TEST_CONFIG.CREATE_FEED_CAMPAIGN_URL_PATH);
        this.configureFeedButton = page.getByRole('button', { name: 'Configure Feed' });
        this.feedFlowIcon = page.getByText('databaseFeed');
    }

    async submitStep() {
        await this.configureFeedButton.click();
        return new Step2FeedConfigurationPage(this.page);
    }
}

export class Step1ManualCampaignDetailsPage extends CreateCampaignStep1BasePage {
    readonly addJobsButton: Locator;
    readonly manualFlowIcon: Locator;

    constructor(page: Page) {
        super(page, TEST_CONFIG.CREATE_MANUAL_CAMPAIGN_URL_PATH);
        this.addJobsButton = page.getByRole('button', { name: 'Add jobs' });
        this.manualFlowIcon = page.getByText('highlight_mouse_cursorManual');
    }

    async submitStep() {
        await this.addJobsButton.click();
        return new Step2ManualJobsPage(this.page);
    }
}

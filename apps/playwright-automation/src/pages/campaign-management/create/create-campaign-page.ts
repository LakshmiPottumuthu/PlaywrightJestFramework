import { TEST_CONFIG } from '@fixtures/test-data';
import { BasePage } from '@pages/base-page';
import { Locator, Page } from '@playwright/test';

type CampaignJobSourceOption = 'Manually Add Jobs' | 'Use a Feed';

export class CreateCampaignPage extends BasePage {
    readonly campaignJobSourceRadioGroup: Locator;
    readonly setUpCampaignButton: Locator;

    constructor(page: Page) {
        super(page);
        this.campaignJobSourceRadioGroup = page.getByRole('radiogroup');
        this.setUpCampaignButton = page.getByRole('button', { name: 'Set Up Campaign' });
    }

    async navigateToPage() {
        await super.goto(TEST_CONFIG.CREATE_CAMPAIGN_URL_PATH);
    }

    getJobSourceOption(sourceName: CampaignJobSourceOption): Locator {
        return this.campaignJobSourceRadioGroup.getByRole('radio', { name: sourceName });
    }
    async selectJobSource(sourceName: CampaignJobSourceOption) {
        await this.getJobSourceOption(sourceName).check({ force: true });
    }
}

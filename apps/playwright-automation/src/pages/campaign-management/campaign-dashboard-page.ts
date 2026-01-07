import { TEST_CONFIG } from '@fixtures/test-data';
import { BasePage } from '@pages/base-page';
import { MainHeader } from '@pages/components/main-header';
import { Page } from '@playwright/test';

export class CampaignDashboardPage extends BasePage {
    readonly header: MainHeader;
    readonly newCampaignButton;
    readonly newFeedButton;

    constructor(page: Page) {
        super(page);
        this.header = new MainHeader(page);
        this.newCampaignButton = this.page.getByRole('link', { name: 'New Campaign' });
        this.newFeedButton = this.page.getByRole('link', { name: 'Add a New Feed' });
    }

    async navigateToPage(): Promise<void> {
        await this.goto(TEST_CONFIG.CAMPAIGNS_PATH);
    }
}

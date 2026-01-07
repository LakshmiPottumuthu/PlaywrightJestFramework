import { test as base } from '@fixtures/campaign/create-step2.fixture';
import { CampaignBudgetFeedStep3Page } from '@pages/campaign-management/create/step3-campaign-budget-page';

export type CreateCampaignStep3Fixtures = {
    selectedFeed: string;
    campaignBudgetFeedStep3Page: CampaignBudgetFeedStep3Page;
};

export const test = base.extend<CreateCampaignStep3Fixtures>({
    selectedFeed: async ({ step2FeedConfigurationPage }, use) => {
        const feedName = await step2FeedConfigurationPage.selectedFeedInput.inputValue();
        await use(feedName);
    },
    campaignBudgetFeedStep3Page: async ({ step2FeedConfigurationPage }, use) => {
        const campaignBudgetFeedStep3Page = await step2FeedConfigurationPage.submitStep();
        await use(campaignBudgetFeedStep3Page);
    },
});

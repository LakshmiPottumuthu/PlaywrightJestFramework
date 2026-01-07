import { faker } from '@faker-js/faker';
import { test as base } from '@fixtures/auth/user-auth.fixture';
import {
    Step1FeedCampaignDetailsPage,
    Step1ManualCampaignDetailsPage,
} from '@pages/campaign-management/create/step1-campaign-details-page';
import { Step2FeedConfigurationPage } from '@pages/campaign-management/create/step2-feed-configuration-page';
import { Step2ManualJobsPage } from '@pages/campaign-management/create/step2-manual-jobs-page';

export type CreateCampaignStep2Fixtures = {
    generatedCampaignName: string;
    step2FeedConfigurationPage: Step2FeedConfigurationPage;
    step2ManualJobsPage: Step2ManualJobsPage;
};

export const test = base.extend<CreateCampaignStep2Fixtures>({
    generatedCampaignName: async ({}, use) => {
        const name = 'Campaign ' + faker.company.name().substring(0, 30);
        await use(name);
    },

    step2FeedConfigurationPage: async ({ page, generatedCampaignName }, use) => {
        const step1CampaignDetailsPage = new Step1FeedCampaignDetailsPage(page);
        await step1CampaignDetailsPage.navigateToPage();
        await step1CampaignDetailsPage.fillCampaignName(generatedCampaignName);
        const step2FeedConfigurationPage: Step2FeedConfigurationPage = await step1CampaignDetailsPage.submitStep();

        await use(step2FeedConfigurationPage);
    },

    step2ManualJobsPage: async ({ page, generatedCampaignName }, use) => {
        const step1CampaignDetailsPage = new Step1ManualCampaignDetailsPage(page);
        await step1CampaignDetailsPage.navigateToPage();
        await step1CampaignDetailsPage.fillCampaignName(generatedCampaignName);
        const step2ManualJobsPage: Step2ManualJobsPage = await step1CampaignDetailsPage.submitStep();

        await use(step2ManualJobsPage);
    },
});

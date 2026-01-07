import { faker } from '@faker-js/faker';
import { test as base } from '@fixtures/campaign/create-step2.fixture';
import { CampaignBudgetManualStep3Page } from '@pages/campaign-management/create/step3-campaign-budget-page';
import { JobDataMock, applyDraftJobsRouteMock, generateJobData } from '@utils/mocks/job-api-mock';

export type CreateCampaignStep3Fixtures = {
    campaignBudgetManualStep3Page: CampaignBudgetManualStep3Page;
    draftSelectedJobs: JobDataMock[];
};
let jobDataMocks: JobDataMock[] = [];

export const test = base.extend<CreateCampaignStep3Fixtures>({
    draftSelectedJobs: async ({ page }, use) => {
        jobDataMocks = faker.helpers.multiple(() => generateJobData(), { count: 3 });
        await applyDraftJobsRouteMock(page, jobDataMocks);
        await use(jobDataMocks);
    },

    campaignBudgetManualStep3Page: async ({ step2ManualJobsPage }, use) => {
        await step2ManualJobsPage.selectAllJobs();
        const campaignBudgetManualStep3Page = await step2ManualJobsPage.submitStep();
        await use(campaignBudgetManualStep3Page);
    },
});

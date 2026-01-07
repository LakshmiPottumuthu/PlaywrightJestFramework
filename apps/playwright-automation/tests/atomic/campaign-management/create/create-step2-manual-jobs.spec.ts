import { faker } from '@faker-js/faker';
import { test } from '@fixtures/campaign/create-step2.fixture';
import { CAMPAIGN_STEP_NAMES } from '@pages/campaign-management/create/components/create-campaign-footer-component';
import { SelectJobTableRow } from '@pages/campaign-management/create/components/select-job-table-row';
import { DraftJobHeaderName, Step2ManualJobsPage } from '@pages/campaign-management/create/step2-manual-jobs-page';
import { expect } from '@playwright/test';
import { JobDataMock, applyDraftJobsRouteMock, generateJobData } from '@utils/mocks/job-api-mock';

/**
 * Atomic tests for Step 2 - Create Campaign Manual Jobs page
 */
test.describe('Create Campaign Step 2 - Manual Jobs', () => {
    let step2Page: Step2ManualJobsPage;
    let campaignName: string;

    test.describe('Initial page state', () => {
        test.beforeEach(async ({ step2ManualJobsPage, generatedCampaignName }) => {
            campaignName = generatedCampaignName;
            step2Page = step2ManualJobsPage;
        });

        test('Campaign sub title - displays saved campaign name', async () => {
            await expect(step2Page.formSubTitle).toHaveText(new RegExp(campaignName));
            await expect(step2Page.availableJobsCountLabel).toHaveText(/Available jobs \(\d+\)/);
            await expect(step2Page.stepsFooterComponent.priorNextStepLabel).toHaveText('Add 0 Jobs');
            await expect(step2Page.stepsFooterComponent.secondaryNextStepLabel).toHaveText(`to ${campaignName}`);
        });

        test('Display current step state in the progress footer', async () => {
            const stepsFooterComponent = step2Page.stepsFooterComponent;
            await expect(stepsFooterComponent.allStepsLabels).toHaveCount(3);
            await expect.soft(stepsFooterComponent.campaignDetailsLabel).toBeVisible();
            await expect.soft(stepsFooterComponent.addJobsLabel).toBeVisible();
            await expect.soft(stepsFooterComponent.budgetAndPricingLabel).toBeVisible();

            await expect.soft(stepsFooterComponent.getCurrentStep()).toHaveText(CAMPAIGN_STEP_NAMES.STEP2_ADD_JOBS);
            await expect
                .soft(stepsFooterComponent.getNotCompletedSteps())
                .toHaveText([CAMPAIGN_STEP_NAMES.STEP3_BUDGET_AND_PRICING]);
            await expect
                .soft(stepsFooterComponent.getCompletedSteps())
                .toHaveText([CAMPAIGN_STEP_NAMES.STEP1_CAMPAIGN_DETAILS]);
        });

        test('Draft Jobs table - displays correct header columns', async () => {
            const expectedHeaders: DraftJobHeaderName[] = ['Select all', 'Job Title', 'Ref', 'Status'] as const;
            for (const headerName of expectedHeaders) {
                const headerCell = step2Page.getDraftJobsTableHeaderCell(headerName);
                await expect.soft(headerCell, `Table header - ${headerName}`).toBeVisible();
            }
        });

        test('Try to proceed to Step 3 without selecting any jobs', async () => {
            await step2Page.submitStep();
            await expect(step2Page.stepsFooterComponent.priorNextStepLabel).toHaveText(
                'Add jobs to the campaign to continue'
            );
        });
    });

    test.describe('Available Draft Jobs List', () => {
        let availableDraftJobs: JobDataMock[] = [];

        test.beforeEach('Mock Request of GET Draft Jobs', async ({ page }) => {
            availableDraftJobs = faker.helpers.multiple(() => generateJobData(), { count: 3 });
            await applyDraftJobsRouteMock(page, availableDraftJobs);
        });

        test.beforeEach(async ({ step2ManualJobsPage, generatedCampaignName }) => {
            step2Page = step2ManualJobsPage;
            campaignName = generatedCampaignName;
        });

        test('Should display available draft jobs table data', async () => {
            await expect(step2Page.availableJobsCountLabel).toHaveText(`Available jobs (${availableDraftJobs.length})`);
            for (let i = 0; i < availableDraftJobs.length; i++) {
                const jobData: JobDataMock = availableDraftJobs[i];
                const jobRow: SelectJobTableRow = step2Page.getJobRowDetailsByIndex(i);

                const rowContext = `Row ${i + 1}:  Expected Job Details: ${JSON.stringify(jobData)}`;

                await expect.soft(jobRow.jobTitleCell, rowContext).toHaveText(jobData.title);
                const locationText = `${jobData.location.name}, ${jobData.location.state}`;
                await expect.soft(jobRow.locationLabel, rowContext).toHaveText(locationText);
                await expect.soft(jobRow.statusCell, rowContext).toHaveText('Draft');
                // TODO: Uncomment Ref column check when the RP-1047 is ready
                // await expect.soft(jobRow.referenceCell, rowContext).toHaveText(jobData.refID);
            }
        });

        test('Select draft jobs and verify footer updates', async () => {
            const firstJobTitle = availableDraftJobs[0].title;
            await step2Page.selectJobRowByTitle(firstJobTitle);
            await expect(step2Page.stepsFooterComponent.priorNextStepLabel).toHaveText('Add 1 Job');
            await expect(step2Page.stepsFooterComponent.secondaryNextStepLabel).toHaveText(`to ${campaignName}`);
        });

        test('Select all draft jobs and verify footer updates', async () => {
            await step2Page.selectAllJobs();
            const totalJobs = availableDraftJobs.length;
            await expect(step2Page.stepsFooterComponent.priorNextStepLabel).toHaveText(`Add ${totalJobs} Jobs`);
            await expect(step2Page.stepsFooterComponent.secondaryNextStepLabel).toHaveText(`to ${campaignName}`);
        });
    });

    test.describe('No available Draft Jobs List', () => {
        test.beforeEach('Mock Request of GET Draft Jobs as empty', async ({ page }) => {
            await applyDraftJobsRouteMock(page, []);
        });

        test.beforeEach(async ({ step2ManualJobsPage }) => {
            step2Page = step2ManualJobsPage;
        });

        test('Should display no available draft jobs message', async () => {
            await expect(step2Page.availableJobsCountLabel).toHaveText('Available jobs (0)');
            await expect(step2Page.draftJobsTableRows).toHaveCount(2); // only header + no available message row
            await expect(step2Page.page.getByText('Oops! You don’t have any draft jobs yet.')).toBeVisible();
            await expect(
                step2Page.page.getByText('You need jobs to create a campaign. Exit the flow to post a new job.')
            ).toBeVisible();
        });

        test('Should be able to redirect user to Jobs page to create new job ad', async () => {
            await expect(step2Page.exitToMyJobsButton).toBeVisible();
            await step2Page.exitToMyJobsButton.click();
            await expect(step2Page.page).toHaveURL(/.*\/jobs/);
        });
    });
});

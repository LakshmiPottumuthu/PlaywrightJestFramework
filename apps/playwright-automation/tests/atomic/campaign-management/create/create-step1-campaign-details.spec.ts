import { faker } from '@faker-js/faker';
import { test } from '@fixtures/auth/user-auth.fixture';
import { CAMPAIGN_STEP1_VALIDATIONS, TEST_CONFIG } from '@fixtures/test-data';
import { CAMPAIGN_STEP_NAMES } from '@pages/campaign-management/create/components/create-campaign-footer-component';
import { CreateCampaignCommonStepsBasePage } from '@pages/campaign-management/create/create-campaign-common-steps-base-page';
import {
    Step1FeedCampaignDetailsPage,
    Step1ManualCampaignDetailsPage,
} from '@pages/campaign-management/create/step1-campaign-details-page';
import { expect } from '@playwright/test';

/**
 * Atomic tests for Step 1 - Create Campaign Details page (Manual & Feed flows)
 */
test.describe('Create Campaign Details Step 1 Page Validation', () => {
    test.describe('Manually Add Jobs', () => {
        let createManualCampaignPage: Step1ManualCampaignDetailsPage;

        test.beforeEach(async ({ page }) => {
            createManualCampaignPage = new Step1ManualCampaignDetailsPage(page);
            await createManualCampaignPage.navigateToPage();
        });

        test('Display current step state in the progress footer', async () => {
            const stepsFooterComponent = createManualCampaignPage.stepsFooterComponent;
            await expect(stepsFooterComponent.allStepsLabels).toHaveCount(3);
            await expect.soft(stepsFooterComponent.campaignDetailsLabel).toBeVisible();
            await expect.soft(stepsFooterComponent.addJobsLabel).toBeVisible();
            await expect.soft(stepsFooterComponent.budgetAndPricingLabel).toBeVisible();

            await expect
                .soft(stepsFooterComponent.getCurrentStep())
                .toHaveText(CAMPAIGN_STEP_NAMES.STEP1_CAMPAIGN_DETAILS);
            await expect
                .soft(stepsFooterComponent.getNotCompletedSteps())
                .toHaveText([CAMPAIGN_STEP_NAMES.STEP2_ADD_JOBS, CAMPAIGN_STEP_NAMES.STEP3_BUDGET_AND_PRICING]);
            await expect.soft(stepsFooterComponent.getCompletedSteps()).toHaveCount(0);
        });

        test(`Manual: Campaign name - 40 characters`, async () => {
            await createManualCampaignPage.fillCampaignName(faker.string.alphanumeric({ length: 40 }));
            await expect(createManualCampaignPage.campaignNameHintLabel).toHaveText(
                CAMPAIGN_STEP1_VALIDATIONS.CAMPAIGN_NAME_UNIQUE
            );
            await expect(createManualCampaignPage.addJobsButton).toBeEnabled();
        });

        test(`Manual: Campaign name - over 40 characters validation`, async () => {
            await createManualCampaignPage.fillCampaignName(faker.string.alphanumeric({ length: 41 }));
            await createManualCampaignPage.submitStep();

            const validationMessage = await createManualCampaignPage.getCampaignNameError();
            expect(validationMessage).toBe(CAMPAIGN_STEP1_VALIDATIONS.CAMPAIGN_NAME_LENGTH);
            await expect(createManualCampaignPage.addJobsButton).toBeEnabled();
        });

        test(`Manual: Campaign name - only spaces validation`, async () => {
            await createManualCampaignPage.fillCampaignName('  \t\n  ');
            await expect(createManualCampaignPage.addJobsButton).toBeDisabled();
        });

        test(`Manual: Campaign name - required field validation`, async () => {
            await createManualCampaignPage.fillCampaignName(faker.string.alphanumeric({ length: 41 }));
            await createManualCampaignPage.submitStep();
            await createManualCampaignPage.campaignNameInput.clear();

            const validationMessage = await createManualCampaignPage.getCampaignNameError();
            expect(validationMessage).toBe(CAMPAIGN_STEP1_VALIDATIONS.CAMPAIGN_NAME_REQUIRED);
            await expect(createManualCampaignPage.addJobsButton).toBeDisabled();
        });

        test('Manual: Should display Manual icon', async () => {
            await expect(createManualCampaignPage.manualFlowIcon).toBeVisible();
        });

        test('Manual: Should be able to Exit Campaign Creation', async ({ page }) => {
            const exitCampaignCreationModal = await createManualCampaignPage.openExitCampaignCreationModal();
            await expect(exitCampaignCreationModal.modalTitleLocator).toBeVisible();

            await exitCampaignCreationModal.confirm();
            await expect(page).toHaveURL(TEST_CONFIG.DASHBOARD_URL_PATTERN); // last visited page
        });
    });

    test.describe('Use a Feed', () => {
        let createFeedCampaignPage: Step1FeedCampaignDetailsPage;

        test.beforeEach(async ({ page }) => {
            createFeedCampaignPage = new Step1FeedCampaignDetailsPage(page);
            await createFeedCampaignPage.navigateToPage();
        });

        test('Display current step state in the progress footer', async () => {
            const stepsFooterComponent = createFeedCampaignPage.stepsFooterComponent;
            await expect(stepsFooterComponent.allStepsLabels).toHaveCount(3);
            await expect.soft(stepsFooterComponent.campaignDetailsLabel).toBeVisible();
            await expect.soft(stepsFooterComponent.configurationLabel).toBeVisible();
            await expect.soft(stepsFooterComponent.budgetAndPricingLabel).toBeVisible();

            await expect
                .soft(stepsFooterComponent.getCurrentStep())
                .toHaveText(CAMPAIGN_STEP_NAMES.STEP1_CAMPAIGN_DETAILS);
            await expect
                .soft(stepsFooterComponent.getNotCompletedSteps())
                .toHaveText([CAMPAIGN_STEP_NAMES.STEP2_CONFIGURATION, CAMPAIGN_STEP_NAMES.STEP3_BUDGET_AND_PRICING]);
            await expect.soft(stepsFooterComponent.getCompletedSteps()).toHaveCount(0);
        });

        test(`Feed: Campaign name - 40 characters`, async () => {
            await createFeedCampaignPage.fillCampaignName(faker.string.alphanumeric({ length: 40 }));
            await expect(createFeedCampaignPage.campaignNameHintLabel).toHaveText(
                CAMPAIGN_STEP1_VALIDATIONS.CAMPAIGN_NAME_UNIQUE
            );
            await expect(createFeedCampaignPage.configureFeedButton).toBeEnabled();
        });

        test(`Feed: Campaign name - over 40 characters validation`, async () => {
            await createFeedCampaignPage.fillCampaignName(faker.string.alphanumeric({ length: 41 }));
            await createFeedCampaignPage.submitStep();

            const validationMessage = await createFeedCampaignPage.getCampaignNameError();
            expect(validationMessage).toBe(CAMPAIGN_STEP1_VALIDATIONS.CAMPAIGN_NAME_LENGTH);
            await expect(createFeedCampaignPage.configureFeedButton).toBeEnabled();
        });

        test(`Feed: Campaign name - only spaces validation`, async () => {
            await createFeedCampaignPage.fillCampaignName('  \t\n  ');
            await expect(createFeedCampaignPage.configureFeedButton).toBeDisabled();
        });

        test(`Feed: Campaign name - required field validation`, async () => {
            await createFeedCampaignPage.fillCampaignName(faker.string.alphanumeric({ length: 41 }));
            await createFeedCampaignPage.submitStep();
            await createFeedCampaignPage.campaignNameInput.clear();

            const validationMessage = await createFeedCampaignPage.getCampaignNameError();
            expect(validationMessage).toBe(CAMPAIGN_STEP1_VALIDATIONS.CAMPAIGN_NAME_REQUIRED);
            await expect(createFeedCampaignPage.configureFeedButton).toBeDisabled();
        });

        test('Feed: Should display Feed icon', async () => {
            await expect(createFeedCampaignPage.feedFlowIcon).toBeVisible();
        });

        test('Feed: Should be able to Cancel Exit Campaign Creation', async ({ page }) => {
            const exitCampaignCreationModal = await createFeedCampaignPage.openExitCampaignCreationModal();
            await expect(exitCampaignCreationModal.modalTitleLocator).toBeVisible();

            await exitCampaignCreationModal.cancel();
            await expect(page).toHaveURL(TEST_CONFIG.CREATE_FEED_CAMPAIGN_URL_PATH);
        });
    });
});

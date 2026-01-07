import { test } from '@fixtures/auth/user-auth.fixture';
import { TEST_CONFIG } from '@fixtures/test-data';
import { CampaignDashboardPage } from '@pages/campaign-management/campaign-dashboard-page';
import { CreateCampaignPage } from '@pages/campaign-management/create/create-campaign-page';
import { expect } from '@playwright/test';

test.describe('Create Campaign Page', () => {
    let createCampaignPage: CreateCampaignPage;

    test('Navigate to Create Campaign Page via header', async ({ page }) => {
        const campaignDashboardPage = new CampaignDashboardPage(page);
        await campaignDashboardPage.navigateToPage();
        await campaignDashboardPage.newCampaignButton.click();

        await expect(page).toHaveURL(new RegExp(TEST_CONFIG.CREATE_CAMPAIGN_URL_PATH));
    });

    test.describe('Create Campaign Job Source Selection', () => {
        test.beforeEach('Navigate to Create Campaign Page', async ({ page }) => {
            createCampaignPage = new CreateCampaignPage(page);
            await createCampaignPage.navigateToPage();
        });

        test('should display job source options and Set Up Campaign button', async () => {
            await expect.soft(createCampaignPage.campaignJobSourceRadioGroup).toBeVisible();
            await expect.soft(createCampaignPage.setUpCampaignButton).toBeDisabled();
            await expect.soft(createCampaignPage.getJobSourceOption('Use a Feed')).toBeChecked({ checked: false });
            await expect
                .soft(createCampaignPage.getJobSourceOption('Manually Add Jobs'))
                .toBeChecked({ checked: false });
        });

        for (const source of ['Manually Add Jobs', 'Use a Feed'] as const) {
            test(`should enable Set Up Campaign button after selecting option: ${source}`, async ({ page }) => {
                await createCampaignPage.selectJobSource(source);
                await expect(createCampaignPage.getJobSourceOption(source)).toBeChecked();
                await expect(createCampaignPage.setUpCampaignButton).toBeEnabled();

                await createCampaignPage.setUpCampaignButton.click();
                await expect(page).toHaveURL(
                    new RegExp(
                        source === 'Manually Add Jobs'
                            ? TEST_CONFIG.CREATE_MANUAL_CAMPAIGN_URL_PATH
                            : TEST_CONFIG.CREATE_FEED_CAMPAIGN_URL_PATH
                    )
                );
            });
        }
    });
});

import { faker } from '@faker-js/faker';
import { test } from '@fixtures/campaign/create-step2.fixture';
import { CAMPAIGN_STEP_NAMES } from '@pages/campaign-management/create/components/create-campaign-footer-component';
import { expect } from '@playwright/test';

import {
    ContractTypeOption,
    Step2FeedConfigurationPage,
} from '@/pages/campaign-management/create/step2-feed-configuration-page';

/**
 * Atomic tests for Step 2 - Create Campaign Feed Configuration page
 */
test.describe('Create Campaign Step 2 - Feed Configuration', () => {
    let step2Page: Step2FeedConfigurationPage;
    let campaignName: string;

    test.beforeEach(async ({ step2FeedConfigurationPage, generatedCampaignName }) => {
        campaignName = generatedCampaignName;
        step2Page = step2FeedConfigurationPage;
    });

    test('Campaign sub title - displays saved campaign name', async () => {
        await expect(step2Page.formSubTitle).toHaveText(new RegExp(`${campaignName}`));
    });

    test('Display current step state in the progress footer', async () => {
        const stepsFooterComponent = step2Page.stepsFooterComponent;
        await expect(stepsFooterComponent.allStepsLabels).toHaveCount(3);
        await expect.soft(stepsFooterComponent.campaignDetailsLabel).toBeVisible();
        await expect.soft(stepsFooterComponent.configurationLabel).toBeVisible();
        await expect.soft(stepsFooterComponent.budgetAndPricingLabel).toBeVisible();

        await expect.soft(stepsFooterComponent.getCurrentStep()).toHaveText(CAMPAIGN_STEP_NAMES.STEP2_CONFIGURATION);
        await expect
            .soft(stepsFooterComponent.getNotCompletedSteps())
            .toHaveText([CAMPAIGN_STEP_NAMES.STEP3_BUDGET_AND_PRICING]);
        await expect
            .soft(stepsFooterComponent.getCompletedSteps())
            .toHaveText([CAMPAIGN_STEP_NAMES.STEP1_CAMPAIGN_DETAILS]);
    });

    test('Should have default selected Feed source including entire feed', async () => {
        await expect(step2Page.selectedFeedInput).toHaveValue('Maxihire ATS Feed (45 Jobs)');

        const selectedFeedCustomisationOption = step2Page.getSelectedFeedCustomisationOption();
        await expect(selectedFeedCustomisationOption).toHaveText(/Include Entire Feed \(45 Jobs\)/);

        await expect.soft(step2Page.feedIncludeExcludeRadioButton).not.toBeVisible();
        await expect.soft(step2Page.locationInput).not.toBeVisible();
        await expect.soft(step2Page.jobTitleKeywordsInput).not.toBeVisible();
        await expect.soft(step2Page.contractTypeCheckbox).not.toBeVisible();
        await expect.soft(step2Page.cpaFilterTypeDropdown).not.toBeVisible();
    });

    test('Should be able to select Feed source from dropdown', async () => {
        await step2Page.selectFeedSource('Another Field');
        await expect(step2Page.selectedFeedInput).toHaveValue('Another Field (30 Jobs)');

        const selectedFeedCustomisationOption = step2Page.getSelectedFeedCustomisationOption();
        await expect(selectedFeedCustomisationOption).toHaveText(/Include Entire Feed \(30 Jobs\)/);
    });

    test('Should be able to select Feed customisation option', async () => {
        await step2Page.selectFeedCustomisationOption('Customise Your Selection');

        const selectedFeedCustomisationOption = step2Page.getSelectedFeedCustomisationOption();
        await expect(selectedFeedCustomisationOption).toHaveText(/Customise Your Selection/);

        await expect.soft(step2Page.feedIncludeExcludeRadioButton).toBeVisible();
        await expect.soft(step2Page.getSelectedFeedIncludeExcludeOption()).toHaveText('Exclude Jobs');
        await expect.soft(step2Page.locationInput).toBeVisible();
        await expect.soft(step2Page.jobTitleKeywordsInput).toBeVisible();
        await expect.soft(step2Page.contractTypeCheckbox).toBeVisible();
        await expect.soft(step2Page.cpaFilterTypeDropdown).toBeVisible();
    });

    test.describe('Should be able to Customise Feed Selection', () => {
        test.beforeEach('Enable Feed Customisation option', async () => {
            await step2Page.selectFeedCustomisationOption('Customise Your Selection');
        });

        test('by selecting Include option', async () => {
            await step2Page.selectFeedIncludeExcludeOption('Include Jobs');
            await expect(step2Page.getSelectedFeedIncludeExcludeOption()).toHaveText('Include Jobs');
        });

        test('by adding Location filter', async () => {
            await step2Page.selectLocation('States');
            await step2Page.selectLocation('United Kingdom');

            await expect(step2Page.selectedLocationsChips).toContainText(['United States', 'United Kingdom']);

            await step2Page.deleteSelectedLocation('United States');
            await expect(step2Page.selectedLocationsChips).toHaveCount(1);
            await step2Page.deleteSelectedLocation('United Kingdom');
            await expect(step2Page.selectedLocationsChips).toHaveCount(0);
        });

        test('by adding Job Title Keyword filter', async () => {
            await step2Page.selectJobTitleKeyword('Product');
            await step2Page.selectJobTitleKeyword('QA Engineer');

            await expect(step2Page.selectedJobTitleKeywordsChips).toContainText(['Product Manager', 'QA Engineer']);

            await step2Page.deleteSelectedJobTitleKeyword('QA Engineer');
            await expect(step2Page.selectedJobTitleKeywordsChips).toHaveCount(1);
            await step2Page.deleteSelectedJobTitleKeyword('Product Manager');
            await expect(step2Page.selectedJobTitleKeywordsChips).toHaveCount(0);
        });

        test('by checking Contract Type checkboxes', async () => {
            const CONTRACT_TYPE_OPTIONS: ContractTypeOption[] = ['Permanent', 'Contract', 'Temporary', 'Part-time'];

            const options = faker.helpers.arrayElements(CONTRACT_TYPE_OPTIONS, 2);

            await step2Page.clickContractTypeCheckbox(options[0]);
            await expect(step2Page.getSelectedContractTypeCheckbox()).toHaveText(new RegExp(`${options[0]}$`));

            await step2Page.clickContractTypeCheckbox(options[1]);
            await expect(step2Page.getSelectedContractTypeCheckbox()).toHaveText(
                options
                    .sort((a, b) => CONTRACT_TYPE_OPTIONS.indexOf(a) - CONTRACT_TYPE_OPTIONS.indexOf(b)) //assure the order ot random extracted values
                    .map((opt) => new RegExp(`${opt}$`))
            );

            await step2Page.clickContractTypeCheckbox(options[0]);
            await step2Page.clickContractTypeCheckbox(options[1]);
            await expect(step2Page.getSelectedContractTypeCheckbox()).toHaveCount(0);
        });

        test.describe('by selecting CPA Filter Type option', () => {
            test('No Filter', async () => {
                await step2Page.selectCpaFilterType('No filter');
                await expect(step2Page.selectedCpaFilterTypeInput).toHaveValue('No filter');
                await expect(step2Page.cpaExactInput).not.toBeVisible();
                await expect(step2Page.cpaMinInput).not.toBeVisible();
                await expect(step2Page.cpaMaxInput).not.toBeVisible();
            });

            test('Exact Value - valid value', async () => {
                await step2Page.selectCpaFilterType('Exact value');
                await expect(step2Page.selectedCpaFilterTypeInput).toHaveValue('Exact value');

                await step2Page.setCpaExactValue('99.99');
                await expect(step2Page.cpaExactInput).toHaveValue(`$99.99`);
            });

            test('Exact Value - invalid values', async () => {
                await step2Page.selectCpaFilterType('Exact value');

                await step2Page.setCpaExactValue('0');
                expect(await step2Page.getCpaExactValidationMessage()).toBe('Must be greater than 0');

                await step2Page.setCpaExactValue('xyz');
                expect(await step2Page.getCpaExactValidationMessage()).toBe('Please provide an exact value');

                await step2Page.submitStep();
                expect(await step2Page.getCpaExactValidationMessage()).toBe('Please provide an exact value');
            });

            for (const cpaFilterOption of ['Between', 'Outside'] as const) {
                test(`${cpaFilterOption} - valid values`, async () => {
                    await step2Page.selectCpaFilterType(cpaFilterOption);
                    await expect(step2Page.selectedCpaFilterTypeInput).toHaveValue(cpaFilterOption);

                    await step2Page.setCpaMinValue('50');
                    await step2Page.setCpaMaxValue('150.5');

                    await expect(step2Page.cpaMinInput).toHaveValue(`$50.00`);
                    await expect(step2Page.cpaMaxInput).toHaveValue(`$150.50`);
                });

                test(`${cpaFilterOption} - invalid values`, async () => {
                    await step2Page.selectCpaFilterType(cpaFilterOption);

                    await step2Page.setCpaMinValue('abc');
                    expect(await step2Page.getCpaMinValidationMessage()).toBe('Please provide a minimum');

                    await step2Page.setCpaMaxValue('+-');
                    expect(await step2Page.getCpaMaxValidationMessage()).toBe('Please provide a maximum');

                    await step2Page.setCpaMinValue('0');
                    expect(await step2Page.getCpaMinValidationMessage()).toBe('Must be greater than 0');

                    await step2Page.setCpaMinValue('200');
                    await step2Page.setCpaMaxValue('0');
                    expect(await step2Page.getCpaMaxValidationMessage()).toBe('Must be greater than 0');

                    await step2Page.setCpaMaxValue('100');
                    expect(await step2Page.getCpaMaxValidationMessage()).toBe('Less than Minimum');

                    await step2Page.setCpaMinValue('100');
                    expect(await step2Page.getCpaMinValidationMessage()).toBe('Less than Maximum');

                    await step2Page.submitStep();
                    expect(await step2Page.getCpaMinValidationMessage()).toBe('Less than Maximum');
                });
            }
        });
    });
});

import { CreateCampaignCommonStepsBasePage } from '@pages/campaign-management/create/create-campaign-common-steps-base-page';
import { CampaignBudgetFeedStep3Page } from '@pages/campaign-management/create/step3-campaign-budget-page';
import { Locator, Page } from '@playwright/test';

export class Step2FeedConfigurationPage extends CreateCampaignCommonStepsBasePage {
    readonly selectFeedDropdown: Locator;
    readonly selectedFeedInput: Locator;
    readonly availableOptions: Locator;

    readonly feedCustomisationRadioButton: Locator;
    readonly feedIncludeExcludeRadioButton: Locator;

    readonly locationInput: Locator;
    readonly jobTitleKeywordsInput: Locator;
    readonly selectedLocationsChips: Locator;
    readonly selectedJobTitleKeywordsChips: Locator;

    readonly contractTypeCheckbox: Locator;

    readonly cpaFilterTypeDropdown: Locator;
    readonly selectedCpaFilterTypeInput: Locator;
    readonly cpaExactInput: Locator;
    readonly cpaMinInput: Locator;
    readonly cpaMaxInput: Locator;

    readonly pricingAndBudgetButton: Locator;

    constructor(page: Page) {
        super(page);

        this.selectFeedDropdown = page.locator('#dropdown-feed');
        this.selectedFeedInput = page.getByRole('textbox', { name: 'Select Feed' });
        this.availableOptions = page.getByRole('listbox', { name: 'Available options' });

        this.feedCustomisationRadioButton = page.getByRole('radiogroup').first();
        this.feedIncludeExcludeRadioButton = page.locator('[role=separator] + [role=radiogroup]');
        this.locationInput = page.getByRole('combobox', { name: 'Location (Optional)' });
        this.jobTitleKeywordsInput = page.getByRole('combobox', { name: 'Job Title Keywords (Optional)' });
        this.selectedLocationsChips = page.locator('div:has(label[for=input-location])+ul [role=button]');
        this.selectedJobTitleKeywordsChips = page.locator(
            'div:has(label[for=input-jobTitleKeywords])+ul [role=button]'
        );
        this.contractTypeCheckbox = page.locator('[for=contractType]+[role=group]');
        this.cpaFilterTypeDropdown = page.locator('#dropdown-cpa');
        this.selectedCpaFilterTypeInput = this.cpaFilterTypeDropdown.getByPlaceholder('Select an option');
        this.cpaExactInput = page.locator("input[name='costDetails.exact']");
        this.cpaMinInput = page.locator("input[name='costDetails.min']");
        this.cpaMaxInput = page.locator("input[name='costDetails.max']");

        this.pricingAndBudgetButton = page.getByRole('button', { name: 'Pricing & Budget' });
    }

    async selectFeedSource(feedName: string) {
        await this.selectFeedDropdown.click();
        await this.selectedFeedInput.fill(feedName);
        await this.availableOptions.getByRole('option', { name: feedName }).click();
    }

    async selectFeedCustomisationOption(option: FeedCustomisationOption) {
        await this.feedCustomisationRadioButton.locator('label[for]').filter({ hasText: option }).click();
    }

    getSelectedFeedCustomisationOption(): Locator {
        return this.feedCustomisationRadioButton
            .locator('label[for]')
            .filter({ has: this.page.getByRole('radio', { checked: true }) })
            .getByRole('paragraph')
            .first();
    }

    async selectFeedIncludeExcludeOption(option: FeedIncludeExcludeOption) {
        await this.feedIncludeExcludeRadioButton.locator('label[for]').filter({ hasText: option }).click();
    }

    getSelectedFeedIncludeExcludeOption(): Locator {
        return this.feedIncludeExcludeRadioButton
            .locator('label[for]')
            .filter({ has: this.page.getByRole('radio', { checked: true }) })
            .getByRole('paragraph')
            .first();
    }

    async selectLocation(location: string) {
        await this.locationInput.click();
        await this.locationInput.fill(location);
        await this.availableOptions.getByRole('option', { name: location }).click();
    }

    async deleteSelectedLocation(location: string) {
        await this.selectedLocationsChips.filter({ hasText: location }).getByLabel('Remove').click();
    }

    async selectJobTitleKeyword(keyword: string) {
        await this.jobTitleKeywordsInput.click();
        await this.jobTitleKeywordsInput.fill(keyword);
        await this.availableOptions.getByRole('option', { name: keyword }).click();
    }

    async deleteSelectedJobTitleKeyword(keyword: string) {
        await this.selectedJobTitleKeywordsChips.filter({ hasText: keyword }).getByLabel('Remove').click();
    }

    async clickContractTypeCheckbox(contractType: ContractTypeOption) {
        await this.contractTypeCheckbox.getByLabel(contractType).click({ force: true });
    }

    getSelectedContractTypeCheckbox(): Locator {
        return this.contractTypeCheckbox
            .locator('label[for]')
            .filter({ has: this.page.getByRole('checkbox', { checked: true }) });
    }

    async selectCpaFilterType(option: CpaFilterTypeOption) {
        await this.cpaFilterTypeDropdown.click();
        await this.availableOptions.getByRole('option', { name: option }).click();
    }

    async setCpaExactValue(value: string) {
        await this.fillInput(this.cpaExactInput, value);
        await this.cpaExactInput.blur();
    }

    async setCpaMinValue(value: string) {
        await this.fillInput(this.cpaMinInput, value);
        await this.cpaMinInput.blur();
    }

    async setCpaMaxValue(value: string) {
        await this.fillInput(this.cpaMaxInput, value);
        await this.cpaMaxInput.blur();
    }

    async getCpaExactValidationMessage(): Promise<string> {
        return await this.getValidationMessage(this.cpaExactInput);
    }

    async getCpaMinValidationMessage(): Promise<string> {
        return await this.getValidationMessage(this.cpaMinInput);
    }

    async getCpaMaxValidationMessage(): Promise<string> {
        return await this.getValidationMessage(this.cpaMaxInput);
    }

    async submitStep() {
        await this.pricingAndBudgetButton.click();
        return new CampaignBudgetFeedStep3Page(this.page);
    }
}

type FeedCustomisationOption = 'Include Entire Feed' | 'Customise Your Selection';
type FeedIncludeExcludeOption = 'Include Jobs' | 'Exclude Jobs';
type ContractTypeOption = 'Contract' | 'Permanent' | 'Temporary' | 'Part-time';
type CpaFilterTypeOption = 'No filter' | 'Between' | 'Exact value' | 'Outside';

export { FeedCustomisationOption, FeedIncludeExcludeOption, ContractTypeOption, CpaFilterTypeOption };

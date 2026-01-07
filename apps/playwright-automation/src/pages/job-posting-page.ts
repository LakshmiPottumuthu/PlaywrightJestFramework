import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

export class JobPostingPage extends BasePage {
    // Job Details Section
    public readonly jobTitleCombobox: Locator;

    public readonly cityOptionsList: Locator;
    public readonly permanentRadio: Locator;
    public readonly contractRadio: Locator;
    public readonly temporaryRadio: Locator;
    public readonly partTimeRadio: Locator;

    public readonly jobReferenceInput: Locator;

    // Location Section
    public readonly usStateButton: Locator;
    public readonly usStateInput: Locator;
    public readonly cityInput: Locator;

    // Pay Section
    public readonly minimumSalaryInput: Locator;
    public readonly maximumSalaryInput: Locator;
    public readonly salaryPeriodDropdown: Locator;
    public readonly displaySalaryCheckbox: Locator;

    // Description Section
    public readonly jobDescriptionTextarea: Locator;

    // Application Details Section
    public readonly contactNameInput: Locator;

    // Navigation
    public readonly continueButton: Locator;
    public readonly previousStepButton: Locator;
    public readonly postBasicJobButton: Locator;
    public readonly postBoostedJobButton: Locator;

    // State options (for dynamic selection)
    public readonly stateOptions: Locator;

    // Plan Selection and Success Indicators
    public readonly freePlanButton: Locator;
    public readonly boostedPlanButton: Locator;
    public readonly budgetInput: Locator;

    constructor(page: Page) {
        super(page);

        // Job Details Section
        this.jobTitleCombobox = page.getByRole('combobox', { name: 'Job title' });
        this.jobReferenceInput = page.getByRole('textbox', { name: 'Job Reference (Optional)' });

        // Dynamic locators for dropdowns
        this.cityOptionsList = page.locator('#townCityZIP-listbox button[role="option"]');
        this.permanentRadio = page.getByRole('radio', { name: /permanent/i });
        this.contractRadio = page.getByRole('radio', { name: /contract/i });
        this.temporaryRadio = page.getByRole('radio', { name: /temporary/i });
        this.partTimeRadio = page.getByRole('radio', { name: /part-time/i });

        // Location Section
        this.usStateButton = page.getByRole('button').filter({ hasText: 'search' }).first();
        this.usStateInput = page.getByRole('textbox', { name: 'Start typing or select from the list' });
        this.cityInput = page.getByRole('combobox', { name: 'City/Town/ZIP' });

        // Pay Section
        this.minimumSalaryInput = page.getByPlaceholder('e.g. 50,000');
        this.maximumSalaryInput = page.getByPlaceholder('e.g. 75,000');
        this.salaryPeriodDropdown = page.getByRole('textbox', { name: 'Select an option' });
        this.displaySalaryCheckbox = page.getByRole('checkbox', { name: /display salary to candidates/i });

        // Description Section - Tiptap Rich Text Editor
        this.jobDescriptionTextarea = page.locator('div[contenteditable="true"].tiptap.ProseMirror');

        // Application Details Section
        this.contactNameInput = page.getByRole('textbox', { name: 'Contact Name (Optional)' });

        // Navigation
        this.continueButton = page.getByRole('button', { name: 'Continue to Job Performance' });
        this.previousStepButton = page.getByRole('button', { name: /previous step/i });
        this.postBasicJobButton = page.getByRole('button', { name: /Post a Basic Job/i });
        this.postBoostedJobButton = page.getByRole('button', { name: /Post a Boosted Job/i });

        // State options
        this.stateOptions = page.getByRole('listbox', { name: 'Available options' });

        // Plan Selection
        this.freePlanButton = page.locator('#basic');
        this.boostedPlanButton = page.locator('#boosted');
        this.budgetInput = page.locator('input[name="budget"]');
    }

    async fillJobTitle(title: string): Promise<void> {
        await this.jobTitleCombobox.fill(title);
    }

    async selectJobTitleFromAutocomplete(title: string): Promise<void> {
        await this.jobTitleCombobox.click();
        await this.jobTitleCombobox.fill(title.substring(0, 15));
        await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: title, exact: true }).click();
    }

    async appendToJobTitle(suffix: string): Promise<void> {
        await this.jobTitleCombobox.click();
        await this.jobTitleCombobox.press('End');
        await this.jobTitleCombobox.type(` ${suffix}`);
    }

    async fillLocation(state: string, city: string, fullLocation: string): Promise<void> {
        // Fill state
        await this.usStateInput.fill(state);
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('option', { name: state, exact: true }).click();

        // Fill city
        await this.cityInput.fill(city);
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('option', { name: fullLocation }).click();
    }

    async fillSalaryRange(min: string, max: string): Promise<void> {
        await this.minimumSalaryInput.fill(min);
        await this.maximumSalaryInput.fill(max);
    }

    async fillJobDescription(description: string): Promise<void> {
        await this.jobDescriptionTextarea.fill(description);
    }

    async setBoostedBudget(budget: string): Promise<void> {
        await this.budgetInput.click();
        await this.budgetInput.clear();
        await this.budgetInput.fill(budget);
        await this.page.waitForTimeout(1000);
    }

    async postBoostedJob(): Promise<void> {
        await this.postBoostedJobButton.click();
    }

    async selectContractType(types: string[]): Promise<void> {
        // Since these are radio buttons, only select the first type provided
        const type = types[0]?.toLowerCase();
        if (!type) return;

        switch (type) {
            case 'permanent':
                await this.permanentRadio.click({ force: true });
                break;
            case 'contract':
                await this.contractRadio.click({ force: true });
                break;
            case 'temporary':
                await this.temporaryRadio.click({ force: true });
                break;
            case 'part-time':
                await this.partTimeRadio.click({ force: true });
                break;
        }
    }

    async fillJobReference(reference?: string): Promise<void> {
        if (reference) {
            await this.jobReferenceInput.fill(reference);
        }
    }

    async selectState(stateName: string): Promise<void> {
        await this.usStateButton.click();
        await this.usStateInput.fill(stateName);
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('option', { name: stateName, exact: true }).click();
    }

    async fillCity(city: string): Promise<void> {
        await this.cityInput.fill(city);

        // Click on the first matching option in the dropdown
        await this.cityOptionsList.first().waitFor({ state: 'visible', timeout: 5000 });
        await this.cityOptionsList.first().click();

        // Wait for form to update after city selection
        await this.page.waitForTimeout(500);
    }

    async fillContactName(name?: string): Promise<void> {
        if (name) {
            await this.contactNameInput.fill(name);
        }
    }

    async toggleDisplaySalary(display: boolean): Promise<void> {
        const isChecked = await this.displaySalaryCheckbox.isChecked();
        if ((display && !isChecked) || (!display && isChecked)) {
            // Click on the parent element containing the checkbox to avoid span interception
            await this.displaySalaryCheckbox.locator('..').click();
        }
    }

    async continueToNextStep(): Promise<void> {
        await this.continueButton.click();
    }

    async goToPreviousStep(): Promise<void> {
        await this.previousStepButton.click();
    }

    async fillJobPost(jobData: {
        title: string;
        contractTypes?: string[];
        reference?: string;
        state: string;
        city: string;
        fullLocation?: string;
        salaryMin: string;
        salaryMax: string;
        description: string;
        contactName?: string;
        displaySalary?: boolean;
        useAutocomplete?: boolean;
    }): Promise<void> {
        // Fill job title - use autocomplete if specified
        if (jobData.useAutocomplete) {
            await this.selectJobTitleFromAutocomplete(jobData.title);
        } else {
            await this.fillJobTitle(jobData.title);
        }

        // Fill contract types
        if (jobData.contractTypes && jobData.contractTypes.length > 0) {
            await this.selectContractType(jobData.contractTypes);
        }

        // Fill reference
        await this.fillJobReference(jobData.reference);

        // Fill location - use combined method if fullLocation provided
        if (jobData.fullLocation) {
            await this.fillLocation(jobData.state, jobData.city, jobData.fullLocation);
        } else {
            await this.selectState(jobData.state);
            await this.fillCity(jobData.city);
        }

        // Fill salary and description
        await this.fillSalaryRange(jobData.salaryMin, jobData.salaryMax);
        await this.fillJobDescription(jobData.description);
        await this.fillContactName(jobData.contactName);

        // Toggle display salary if specified
        if (jobData.displaySalary !== undefined) {
            await this.toggleDisplaySalary(jobData.displaySalary);
        }
    }

    async fillCompleteJobPost(jobData: {
        title: string;
        contractTypes?: string[];
        reference?: string;
        state: string;
        city: string;
        salaryMin: string;
        salaryMax: string;
        description: string;
        contactName?: string;
        displaySalary?: boolean;
        titleSuffix?: string;
    }): Promise<void> {
        await this.fillJobPost(jobData);
        if (jobData.titleSuffix) {
            await this.appendToJobTitle(jobData.titleSuffix);
        }
    }

    async fillBoostedJobPost(jobData: {
        title: string;
        contractTypes?: string[];
        state: string;
        city: string;
        fullLocation: string;
        salaryMin: string;
        salaryMax: string;
        description: string;
        budget: string;
        titleSuffix?: string;
    }): Promise<void> {
        await this.selectJobTitleFromAutocomplete(jobData.title);
        if (jobData.titleSuffix) {
            await this.appendToJobTitle(jobData.titleSuffix);
        }
        if (jobData.contractTypes && jobData.contractTypes.length > 0) {
            await this.selectContractType(jobData.contractTypes);
        }
        await this.fillLocation(jobData.state, jobData.city, jobData.fullLocation);
        await this.fillSalaryRange(jobData.salaryMin, jobData.salaryMax);
        await this.fillJobDescription(jobData.description);
        await this.continueToNextStep();
        await this.selectBoostedPlan();
        await this.setBoostedBudget(jobData.budget);
        await this.postBoostedJob();
    }

    async isJobTitleVisible(): Promise<boolean> {
        return await this.jobTitleCombobox.isVisible();
    }

    async isLocationSectionVisible(): Promise<boolean> {
        return (await this.usStateButton.isVisible()) && (await this.cityInput.isVisible());
    }

    async isPaySectionVisible(): Promise<boolean> {
        return (await this.minimumSalaryInput.isVisible()) && (await this.maximumSalaryInput.isVisible());
    }

    async isContinueButtonEnabled(): Promise<boolean> {
        return await this.continueButton.isEnabled();
    }

    async getJobTitle(): Promise<string> {
        return await this.jobTitleCombobox.inputValue();
    }

    async getSelectedState(): Promise<string> {
        return await this.usStateInput.inputValue();
    }

    async getCity(): Promise<string> {
        const fullValue = await this.cityInput.inputValue();
        // Extract just the city name (before the first comma)
        return fullValue.split(',')[0].trim();
    }

    async getMinimumSalary(): Promise<string> {
        return await this.minimumSalaryInput.inputValue();
    }

    async getMaximumSalary(): Promise<string> {
        return await this.maximumSalaryInput.inputValue();
    }

    async getJobDescription(): Promise<string> {
        return (await this.jobDescriptionTextarea.textContent()) || '';
    }

    async getContactName(): Promise<string> {
        return await this.contactNameInput.inputValue();
    }

    async isDisplaySalaryChecked(): Promise<boolean> {
        return await this.displaySalaryCheckbox.isChecked();
    }

    async isPermanentSelected(): Promise<boolean> {
        return await this.permanentRadio.isChecked();
    }

    async isContractSelected(): Promise<boolean> {
        return await this.contractRadio.isChecked();
    }

    async isTemporarySelected(): Promise<boolean> {
        return await this.temporaryRadio.isChecked();
    }

    async isPartTimeSelected(): Promise<boolean> {
        return await this.partTimeRadio.isChecked();
    }

    async navigateToJobPosting(): Promise<void> {
        await this.goto('/jobs/post');
        await this.waitForPageLoad();
    }

    async selectPlan(planType: 'basic' | 'boosted'): Promise<void> {
        const planButton = planType === 'basic' ? this.freePlanButton : this.boostedPlanButton;
        await planButton.click({ force: true });
        await this.page.waitForTimeout(500);
    }

    async selectFreePlan(): Promise<void> {
        await this.selectPlan('basic');
    }

    async selectBoostedPlan(): Promise<void> {
        await this.selectPlan('boosted');
    }

    async postBasicJob(): Promise<void> {
        await this.postBasicJobButton.click();
        // Wait for navigation to complete
        await this.page.waitForURL(/\/jobs\/job\.[a-zA-Z0-9]+$/, { timeout: 30000 });
    }

    async verifyJobPostingSuccess(): Promise<boolean> {
        // Primary verification: Check for job posting success URL pattern
        const currentUrl = this.page.url();
        const jobUrlPattern = /\/jobs\/job\.[a-zA-Z0-9]+$/;

        if (jobUrlPattern.test(currentUrl)) {
            return true;
        }

        return false;
    }

    async verifyFormData(expectedData: {
        title: string;
        state: string;
        city: string;
        salaryMin: string;
        salaryMax: string;
    }): Promise<void> {
        const actualTitle = await this.getJobTitle();
        const actualState = await this.getSelectedState();
        const actualCity = await this.getCity();
        const actualMinSalary = (await this.getMinimumSalary()).replace(/,/g, '').replace(/\.00$/, '');
        const actualMaxSalary = (await this.getMaximumSalary()).replace(/,/g, '').replace(/\.00$/, '');

        if (actualTitle !== expectedData.title)
            throw new Error(`Title mismatch: expected ${expectedData.title}, got ${actualTitle}`);
        if (actualState !== expectedData.state)
            throw new Error(`State mismatch: expected ${expectedData.state}, got ${actualState}`);
        if (actualCity !== expectedData.city)
            throw new Error(`City mismatch: expected ${expectedData.city}, got ${actualCity}`);
        if (actualMinSalary !== expectedData.salaryMin)
            throw new Error(`Min salary mismatch: expected ${expectedData.salaryMin}, got ${actualMinSalary}`);
        if (actualMaxSalary !== expectedData.salaryMax)
            throw new Error(`Max salary mismatch: expected ${expectedData.salaryMax}, got ${actualMaxSalary}`);
    }
}

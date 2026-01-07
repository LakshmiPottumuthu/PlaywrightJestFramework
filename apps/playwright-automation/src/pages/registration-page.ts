import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

export class RegistrationPage extends BasePage {
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly continueButton: Locator;
    private readonly backButton: Locator;
    private readonly step1Indicator: Locator;
    private readonly step2Indicator: Locator;
    private readonly firstNameValidation: Locator;
    private readonly lastNameValidation: Locator;
    private readonly businessText: Locator;
    private readonly companyText: Locator;
    private readonly companyInput: Locator;
    private readonly businessInput: Locator;

    constructor(page: Page) {
        super(page);

        this.firstNameInput = page.getByRole('textbox', { name: /first name/i });
        this.lastNameInput = page.getByRole('textbox', { name: /last name/i });
        this.continueButton = page.getByRole('button', { name: /continue/i });
        this.backButton = page.getByRole('button', { name: /back/i });
        this.step1Indicator = page.locator('[data-testid="step-1"], div:has-text("1"):has-text("You")').first();
        this.step2Indicator = page
            .locator('[data-testid="step-2"], div:has-text("2"):has-text("Your business")')
            .first();
        this.firstNameValidation = page.locator('[role="alert"]', { hasText: /first name/i });
        this.lastNameValidation = page.locator('[role="alert"]', { hasText: /last name/i });
        this.businessText = page.getByText(/business/i).first();
        this.companyText = page.getByText(/company/i).first();
        this.companyInput = page.getByRole('textbox', { name: /company/i });
        this.businessInput = page.getByRole('textbox', { name: /business/i });
    }

    async fillPersonalInformation(firstName: string, lastName: string) {
        await this.fillInput(this.firstNameInput, firstName);
        await this.fillInput(this.lastNameInput, lastName);
    }

    async continueToNextStep() {
        await this.continueButton.click();
        await this.waitForPageLoad();
    }

    async goBackToPreviousStep() {
        await this.backButton.click();
        await this.waitForPageLoad();
    }

    async completePersonalInfo(firstName: string, lastName: string) {
        await this.fillPersonalInformation(firstName, lastName);
        await this.continueToNextStep();
    }

    async isContinueButtonEnabled(): Promise<boolean> {
        const isVisible = await this.continueButton.isVisible({ timeout: 5000 });
        return isVisible ? await this.continueButton.isEnabled() : false;
    }

    async getFirstNameValidationMessage(): Promise<string> {
        return await this.getValidationMessage(this.firstNameInput);
    }

    async getLastNameValidationMessage(): Promise<string> {
        return await this.getValidationMessage(this.lastNameInput);
    }

    async verifyStep1() {
        await this.verifyElementVisible(this.step1Indicator);
        await this.verifyElementVisible(this.firstNameInput);
        await this.verifyElementVisible(this.lastNameInput);
    }

    async testNameValidation() {
        const testCases = [
            { firstName: '', lastName: '', expectedValid: false, description: 'both empty' },
            { firstName: 'John', lastName: '', expectedValid: false, description: 'last name empty' },
            { firstName: '', lastName: 'Doe', expectedValid: false, description: 'first name empty' },
            { firstName: 'J', lastName: 'D', expectedValid: true, description: 'single characters' },
            { firstName: 'John', lastName: 'Doe', expectedValid: true, description: 'valid names' },
            { firstName: 'Jean-Claude', lastName: 'Van Damme', expectedValid: true, description: 'hyphenated names' },
            { firstName: 'João', lastName: 'Da Silva', expectedValid: true, description: 'special characters' },
        ];

        const results = [];

        for (const { firstName, lastName, expectedValid, description } of testCases) {
            await this.fillPersonalInformation(firstName, lastName);

            const isButtonEnabled = await this.isContinueButtonEnabled();
            const firstNameValidation = await this.getFirstNameValidationMessage();
            const lastNameValidation = await this.getLastNameValidationMessage();

            results.push({
                firstName,
                lastName,
                description,
                expectedValid,
                actualValid: isButtonEnabled,
                firstNameValidation,
                lastNameValidation,
                passed: expectedValid === isButtonEnabled,
            });
        }

        return results;
    }

    async getCurrentStep(): Promise<number> {
        const step1Visible = await this.step1Indicator.isVisible({ timeout: 1000 });
        if (step1Visible) return 1;

        const step2Visible = await this.step2Indicator.isVisible({ timeout: 1000 });
        if (step2Visible) return 2;

        const firstNameVisible = await this.firstNameInput.isVisible({ timeout: 1000 });
        const lastNameVisible = await this.lastNameInput.isVisible({ timeout: 1000 });
        if (firstNameVisible && lastNameVisible) return 1;

        const businessVisible = await this.businessText.isVisible({ timeout: 500 });
        if (businessVisible) return 2;

        const companyVisible = await this.companyText.isVisible({ timeout: 500 });
        if (companyVisible) return 2;

        const companyInputVisible = await this.companyInput.isVisible({ timeout: 500 });
        if (companyInputVisible) return 2;

        const businessInputVisible = await this.businessInput.isVisible({ timeout: 500 });
        if (businessInputVisible) return 2;

        return 0;
    }

    async verifyStepNavigation() {
        const initialStep = await this.getCurrentStep();
        await this.fillPersonalInformation('John', 'Doe');
        await this.continueToNextStep();
        const nextStep = await this.getCurrentStep();

        return {
            initialStep,
            nextStep,
            navigationWorked: initialStep === 1 && nextStep === 2,
        };
    }

    get firstNameField(): Locator {
        return this.firstNameInput;
    }

    get lastNameField(): Locator {
        return this.lastNameInput;
    }

    get continueBtn(): Locator {
        return this.continueButton;
    }

    get backBtn(): Locator {
        return this.backButton;
    }

    get businessTextElement(): Locator {
        return this.businessText;
    }

    get companyTextElement(): Locator {
        return this.companyText;
    }

    async typeSlowly(locator: Locator, text: string, delay: number) {
        await locator.clear();
        for (const char of text) {
            await locator.type(char);
            await this.page.waitForTimeout(delay);
        }
    }
}

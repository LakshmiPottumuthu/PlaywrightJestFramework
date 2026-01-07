import { BasePage } from '@pages/base-page';
import { CreateCampaignFooterComponent } from '@pages/campaign-management/create/components/create-campaign-footer-component';
import { ExitCampaignCreationModal } from '@pages/campaign-management/create/components/exit-campaign-creation-modal';
import { Locator, Page } from '@playwright/test';

export abstract class CreateCampaignCommonStepsBasePage extends BasePage {
    readonly arrowBackIcon: Locator;
    readonly formHeader: Locator;
    readonly formSubTitle: Locator;
    readonly stepsFooterComponent: CreateCampaignFooterComponent;
    readonly exitCampaignCreationButton: Locator;

    protected constructor(page: Page) {
        super(page);

        this.arrowBackIcon = page.getByRole('img', { name: 'arrow_back' });
        this.formHeader = page.getByRole('heading', { level: 1 });
        this.formSubTitle = page.locator('form button:has([aria-label=arrow_back]) + :has(span.text-body-subtle)');
        this.stepsFooterComponent = new CreateCampaignFooterComponent(page);
        this.exitCampaignCreationButton = page.getByRole('button', { name: 'Exit Campaign Creation' });
    }

    abstract submitStep(): Promise<BasePage>;

    async openExitCampaignCreationModal(): Promise<ExitCampaignCreationModal> {
        await this.exitCampaignCreationButton.click();
        return new ExitCampaignCreationModal(this.page);
    }
}

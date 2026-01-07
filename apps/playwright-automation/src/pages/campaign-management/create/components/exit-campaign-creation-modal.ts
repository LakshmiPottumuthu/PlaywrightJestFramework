import { BaseConfirmationModal } from '@pages/base/base-confirmation-modal';
import { Locator, Page } from '@playwright/test';

export class ExitCampaignCreationModal extends BaseConfirmationModal {
    readonly modalTitleLocator: Locator;

    constructor(page: Page) {
        super(page);
        this.modalTitleLocator = page.getByRole('heading', { name: 'Exit Campaign Creation?' });
    }
}

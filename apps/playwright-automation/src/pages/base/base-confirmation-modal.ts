import { BasePage } from '@pages/base-page';
import { Locator, Page } from '@playwright/test';

export abstract class BaseConfirmationModal extends BasePage {
    readonly modalTitleLocator: Locator;
    readonly modalMessageLocator: Locator;

    readonly confirmButtonLocator: Locator;
    readonly cancelButtonLocator: Locator;

    protected constructor(page: Page) {
        super(page);
        this.modalTitleLocator = page.getByRole('heading', { level: 2 });
        this.modalMessageLocator = page.getByText('If you continue, you will lose any progress made.Are you sure?');

        this.confirmButtonLocator = page.getByRole('button', { name: 'Leave and Discard Progress' });
        this.cancelButtonLocator = page.getByRole('button', { name: 'Stay' });
    }

    async confirm() {
        await this.confirmButtonLocator.click();
    }

    async cancel() {
        await this.cancelButtonLocator.click();
    }
}

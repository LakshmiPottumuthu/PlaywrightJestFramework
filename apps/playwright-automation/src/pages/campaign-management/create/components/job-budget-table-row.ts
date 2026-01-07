import { BasePage as BaseComponent } from '@pages/base-page';
import { Locator } from '@playwright/test';

export class JobBudgetTableRow extends BaseComponent {
    readonly jobTitleCell: Locator;
    readonly locationLabel: Locator;
    readonly referenceCell: Locator;
    readonly bidValueInput: Locator;

    constructor(rowLocator: Locator) {
        super(rowLocator.page());

        this.jobTitleCell = rowLocator.getByRole('cell').first().locator('span').first();
        this.locationLabel = rowLocator.getByRole('cell').first().locator('.text-body-subtle');
        this.referenceCell = rowLocator.getByRole('cell').nth(1);
        this.bidValueInput = rowLocator.getByRole('cell').getByPlaceholder('$');
    }

    async fillBidValue(bidValue: string): Promise<void> {
        await this.bidValueInput.fill(bidValue);
        await this.bidValueInput.blur();
    }

    async isBidValueInvalid(): Promise<boolean> {
        const ariaInvalid = await this.bidValueInput.getAttribute('aria-invalid');
        return ariaInvalid === 'true';
    }
}

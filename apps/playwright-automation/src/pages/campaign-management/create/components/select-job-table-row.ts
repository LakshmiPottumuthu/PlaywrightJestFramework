import { BasePage as BaseComponent } from '@pages/base-page';
import { Locator } from '@playwright/test';

export class SelectJobTableRow extends BaseComponent {
    readonly rowCheckbox: Locator;
    readonly jobTitleCell: Locator;
    readonly locationLabel: Locator;
    readonly referenceCell: Locator;
    readonly statusCell: Locator;

    constructor(rowLocator: Locator) {
        super(rowLocator.page());

        this.rowCheckbox = rowLocator.getByLabel('Select row');
        this.jobTitleCell = rowLocator.getByRole('cell').nth(1).locator('.text-body-default');
        this.locationLabel = rowLocator.getByRole('cell').nth(1).locator('.text-body-subtle').last();
        this.referenceCell = rowLocator.getByRole('cell').nth(2);
        this.statusCell = rowLocator.getByRole('cell').last();
    }
}

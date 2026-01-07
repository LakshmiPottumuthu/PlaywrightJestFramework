import { BasePage as BaseComponent } from '@pages/base-page';
import { Locator } from '@playwright/test';

export class UserDialog extends BaseComponent {
    readonly userName: Locator;
    readonly userEmail: Locator;
    readonly accountManagementMenu: Locator;
    readonly supportMenu: Locator;
    readonly signOutButton: Locator;

    constructor(dialogLocator: Locator) {
        super(dialogLocator.page());
        this.userName = dialogLocator.locator('span.text-heading');
        this.userEmail = dialogLocator.locator('span.text-body-subtle').first();
        this.accountManagementMenu = dialogLocator.getByRole('button', { name: 'Account Management' });
        this.supportMenu = dialogLocator.getByRole('button', { name: 'Support chevron_right' });
        this.signOutButton = dialogLocator.getByText('Sign out');
    }
}

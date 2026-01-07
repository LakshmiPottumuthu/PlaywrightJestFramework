import { BasePage as BaseComponent } from '@pages/base-page';
import { UserDialog } from '@pages/components/user-dialog';
import { Locator, Page } from '@playwright/test';

export class MainHeader extends BaseComponent {
    readonly headerLogo: Locator;
    readonly campaignsNavLink: Locator;
    readonly jobsNavLink: Locator;

    readonly userInitialsButton: Locator;
    readonly userMenuDialog: Locator;
    readonly menuButton: Locator; // Hamburger menu button for mobile view
    readonly userMenuSidebar: Locator;

    constructor(page: Page) {
        super(page);
        this.headerLogo = page.getByRole('link', { name: 'ResumeLibrary Logo' });
        this.campaignsNavLink = page.getByRole('link', { name: 'Campaigns' });
        this.jobsNavLink = page.getByRole('link', { name: 'Jobs' });
        this.userInitialsButton = page.getByTestId('user-initials-name');
        this.menuButton = page.getByRole('img', { name: 'menu' });
        this.userMenuDialog = page.locator('div[role="dialog"][data-state="open"]').first();
        this.userMenuSidebar = page.locator('.bg-surface-primary');
    }

    async openUserDialog(): Promise<UserDialog> {
        await this.userInitialsButton.click();
        return new UserDialog(this.userMenuDialog);
    }

    async openUserSidebar(): Promise<UserDialog> {
        await this.menuButton.click();
        return new UserDialog(this.userMenuSidebar);
    }

    async openUserMenu(): Promise<UserDialog> {
        if (await this.menuButton.isVisible()) {
            return this.openUserSidebar();
        } else {
            return this.openUserDialog();
        }
    }
}

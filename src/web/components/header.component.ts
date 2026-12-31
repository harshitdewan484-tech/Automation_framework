import { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly root: Locator;
  readonly brandLink: Locator;
  readonly adminLink: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.root = page.locator('nav');
    this.brandLink = page.getByRole('link', { name: /Shady Meadows/i });
    this.adminLink = page.getByRole('link', { name: /Admin/i });
    this.logoutButton = page.getByRole('button', { name: /Logout/i });
  }

  async openAdmin(): Promise<void> {
    await this.adminLink.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}

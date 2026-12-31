import { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly root: Locator;
  readonly docsLink: Locator;

  constructor(page: Page) {
    this.root = page.locator('nav.navbar');
    this.docsLink = this.root.getByRole('link', { name: 'Docs' });
  }

  async openDocs(): Promise<void> {
    await this.docsLink.click();
  }
}

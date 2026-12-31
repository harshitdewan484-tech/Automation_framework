import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { HeaderComponent } from '../components/header.component';

export class HomePage extends BasePage {
  readonly header: HeaderComponent;
  readonly getStartedLink: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.waitForPageLoad();
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedLink.click();
  }
}

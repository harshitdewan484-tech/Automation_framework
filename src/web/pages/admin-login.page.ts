import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class AdminLoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByLabel(/Username/i);
    this.passwordInput = page.getByLabel(/Password/i);
    this.loginButton = page.getByRole('button', { name: /Login/i });
    this.errorAlert = page.getByRole('alert');
  }

  async open(): Promise<void> {
    await this.goto('/admin');
    await this.waitForPageLoad();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectLoginError(): Promise<void> {
    await expect(this.errorAlert).toBeVisible();
  }
}

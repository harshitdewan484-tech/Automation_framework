import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { HeaderComponent } from '../components/header.component';

export class AdminDashboardPage extends BasePage {
  readonly header: HeaderComponent;
  readonly roomsLink: Locator;
  readonly messagesLink: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.roomsLink = page.getByRole('link', { name: /Rooms/i });
    this.messagesLink = page.getByRole('link', { name: /Messages/i });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.header.logoutButton).toBeVisible();
  }

  async expectRoomVisible(roomName: string): Promise<void> {
    await expect(this.page.getByText(roomName, { exact: true })).toBeVisible();
  }

  async openMessages(): Promise<void> {
    await this.messagesLink.click();
  }
}

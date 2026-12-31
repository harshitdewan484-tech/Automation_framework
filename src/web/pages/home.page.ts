import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { HeaderComponent } from '../components/header.component';
import { CreateMessagePayload } from '@api/models/message.model';

export class HomePage extends BasePage {
  readonly header: HeaderComponent;
  readonly heroHeading: Locator;
  readonly roomsSection: Locator;
  readonly roomCards: Locator;
  readonly contactNameInput: Locator;
  readonly contactEmailInput: Locator;
  readonly contactPhoneInput: Locator;
  readonly contactSubjectInput: Locator;
  readonly contactMessageInput: Locator;
  readonly submitContactButton: Locator;
  readonly contactSuccessHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.heroHeading = page.getByRole('heading', { level: 1 });
    this.roomsSection = page.locator('#rooms');
    this.roomCards = this.roomsSection.getByRole('link', { name: /Book now/i });
    this.contactNameInput = page.getByTestId('ContactName');
    this.contactEmailInput = page.getByTestId('ContactEmail');
    this.contactPhoneInput = page.getByTestId('ContactPhone');
    this.contactSubjectInput = page.getByTestId('ContactSubject');
    this.contactMessageInput = page.getByTestId('ContactDescription');
    this.submitContactButton = page.getByRole('button', { name: /Submit/i });
    this.contactSuccessHeading = page.getByRole('heading', {
      name: /Thanks for getting in touch/i,
    });
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.waitForPageLoad();
  }

  async submitContactForm(payload: CreateMessagePayload): Promise<void> {
    await this.contactNameInput.fill(payload.name);
    await this.contactEmailInput.fill(payload.email);
    await this.contactPhoneInput.fill(payload.phone);
    await this.contactSubjectInput.fill(payload.subject);
    await this.contactMessageInput.fill(payload.description);
    await this.submitContactButton.click();
  }

  async expectContactSubmitted(name: string): Promise<void> {
    await expect(this.contactSuccessHeading).toContainText(name);
  }
}

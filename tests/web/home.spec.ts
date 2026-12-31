import { test, expect } from '@fixtures/test.fixture';
import { MessageListResponse } from '@api/models/message.model';
import { buildMessagePayload } from '@data/booker.data';

test.describe('Home Page (Web)', () => {
  test('should render available rooms on home page', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.roomsSection).toBeVisible();
    await expect(homePage.roomCards).not.toHaveCount(0);
  });

  test('should submit contact form and display confirmation', async ({
    homePage,
    messagesClient,
    authToken,
  }) => {
    const payload = buildMessagePayload();

    try {
      await homePage.open();
      await homePage.submitContactForm(payload);
      await homePage.expectContactSubmitted(payload.name);
    } finally {
      const listResponse = await messagesClient.getAllMessages();
      if (listResponse.ok()) {
        const listBody: MessageListResponse = await listResponse.json();
        const created = listBody.messages.find(
          (m) => m.subject === payload.subject && m.name === payload.name,
        );
        if (created) {
          await messagesClient.deleteMessage(created.id, authToken);
        }
      }
    }
  });
});

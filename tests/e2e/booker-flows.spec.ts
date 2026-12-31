import { test, expect } from '@fixtures/test.fixture';
import { envConfig } from '@config/env.config';
import { MessageListResponse } from '@api/models/message.model';
import { RoomListResponse } from '@api/models/room.model';
import { buildMessagePayload, buildRoomPayload } from '@data/booker.data';

test.describe('Hybrid Web + API Flows (E2E)', () => {
  test('should submit contact enquiry in UI, verify via API, and clean up', async ({
    homePage,
    messagesClient,
    authToken,
  }) => {
    const payload = buildMessagePayload();
    let createdMessageId: number | undefined;

    try {
      // 1. Submit enquiry via UI
      await homePage.open();
      await homePage.submitContactForm(payload);
      await homePage.expectContactSubmitted(payload.name);

      // 2. Verify persistence via API
      const listResponse = await messagesClient.getAllMessages();
      expect(listResponse.status()).toBe(200);
      const listBody: MessageListResponse = await listResponse.json();
      const created = listBody.messages.find(
        (m) => m.subject === payload.subject && m.name === payload.name,
      );
      expect(created).toBeDefined();
      createdMessageId = created?.id;
    } finally {
      // 3. Always clean up via API
      if (createdMessageId !== undefined) {
        const deleteResponse = await messagesClient.deleteMessage(
          createdMessageId,
          authToken,
        );
        expect(deleteResponse.status()).toBe(202);
      }
    }
  });

  test('should seed room via API, verify visibility in Admin UI, and clean up', async ({
    adminLoginPage,
    adminDashboardPage,
    roomsClient,
    authToken,
  }) => {
    const payload = buildRoomPayload({
      description: 'Hybrid E2E seeded room description',
    });
    let seededRoomId: number | undefined;

    try {
      // 1. Seed room via API
      const createResponse = await roomsClient.createRoom(payload, authToken);
      expect(createResponse.status()).toBe(201);

      const listResponse = await roomsClient.getAllRooms();
      const listBody: RoomListResponse = await listResponse.json();
      const seededRoom = listBody.rooms.find(
        (r) => r.roomName === payload.roomName,
      );
      expect(seededRoom).toBeDefined();
      seededRoomId = seededRoom?.roomid;

      // 2. Verify seeded room renders in the Admin dashboard UI
      await adminLoginPage.open();
      await adminLoginPage.login(
        envConfig.adminUsername,
        envConfig.adminPassword,
      );
      await adminDashboardPage.expectLoaded();
      await adminDashboardPage.expectRoomVisible(payload.roomName);
    } finally {
      // 3. Always clean up seeded room
      if (seededRoomId !== undefined) {
        const deleteResponse = await roomsClient.deleteRoom(
          seededRoomId,
          authToken,
        );
        expect(deleteResponse.status()).toBe(202);
      }
    }
  });
});

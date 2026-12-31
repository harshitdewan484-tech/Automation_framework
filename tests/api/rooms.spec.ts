import { test, expect } from '@fixtures/test.fixture';
import { Room, RoomListResponse } from '@api/models/room.model';
import { buildRoomPayload } from '@data/booker.data';

test.describe('Rooms API', () => {
  test('should fetch list of rooms', async ({ roomsClient }) => {
    const response = await roomsClient.getAllRooms();
    expect(response.status()).toBe(200);

    const body: RoomListResponse = await response.json();
    expect(body.rooms.length).toBeGreaterThan(0);
    expect(body.rooms[0]).toMatchObject({
      roomid: expect.any(Number),
      roomName: expect.any(String),
      roomPrice: expect.any(Number),
    });
  });

  test('should fetch a single room by id', async ({ roomsClient }) => {
    const response = await roomsClient.getRoomById(1);
    expect(response.status()).toBe(200);

    const room: Room = await response.json();
    expect(room.roomid).toBe(1);
    expect(room.roomName).toBeTruthy();
  });

  test('should create and delete a room when authenticated', async ({
    roomsClient,
    authToken,
  }) => {
    const payload = buildRoomPayload();
    let createdRoomId: number | undefined;

    try {
      const createResponse = await roomsClient.createRoom(payload, authToken);
      expect(createResponse.status()).toBe(201);

      const listResponse = await roomsClient.getAllRooms();
      expect(listResponse.status()).toBe(200);
      const listBody: RoomListResponse = await listResponse.json();
      const createdRoom = listBody.rooms.find(
        (r) => r.roomName === payload.roomName,
      );
      expect(createdRoom).toBeDefined();
      createdRoomId = createdRoom?.roomid;
    } finally {
      if (createdRoomId !== undefined) {
        const deleteResponse = await roomsClient.deleteRoom(
          createdRoomId,
          authToken,
        );
        expect(deleteResponse.status()).toBe(202);
      }
    }
  });
});

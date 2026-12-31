import { APIResponse } from '@playwright/test';
import { ENDPOINTS } from '@api/endpoints/endpoints';
import { CreateRoomPayload } from '@api/models/room.model';
import { BaseApiClient } from './base.client';

export class RoomsClient extends BaseApiClient {
  async getAllRooms(): Promise<APIResponse> {
    return this.get(ENDPOINTS.rooms.base);
  }

  async getRoomById(id: number | string): Promise<APIResponse> {
    return this.get(ENDPOINTS.rooms.byId(id));
  }

  async createRoom(
    payload: CreateRoomPayload,
    token: string,
  ): Promise<APIResponse> {
    return this.post(ENDPOINTS.rooms.base, {
      data: payload,
      headers: { Cookie: `token=${token}` },
    });
  }

  async deleteRoom(
    id: number | string,
    token: string,
  ): Promise<APIResponse> {
    return this.delete(ENDPOINTS.rooms.byId(id), {
      headers: { Cookie: `token=${token}` },
    });
  }
}

import { APIResponse } from '@playwright/test';
import { ENDPOINTS } from '@api/endpoints/endpoints';
import { CreateMessagePayload } from '@api/models/message.model';
import { BaseApiClient } from './base.client';

export class MessagesClient extends BaseApiClient {
  async getAllMessages(): Promise<APIResponse> {
    return this.get(ENDPOINTS.messages.base);
  }

  async getMessageById(id: number | string): Promise<APIResponse> {
    return this.get(ENDPOINTS.messages.byId(id));
  }

  async createMessage(payload: CreateMessagePayload): Promise<APIResponse> {
    return this.post(ENDPOINTS.messages.base, { data: payload });
  }

  async deleteMessage(
    id: number | string,
    token: string,
  ): Promise<APIResponse> {
    return this.delete(ENDPOINTS.messages.byId(id), {
      headers: { Cookie: `token=${token}` },
    });
  }
}

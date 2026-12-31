import { APIResponse } from '@playwright/test';
import { ENDPOINTS } from '@api/endpoints/endpoints';
import { CreateUserRequest } from '@api/models/user.model';
import { BaseApiClient } from './base.client';

export class UsersClient extends BaseApiClient {
  async getAllUsers(): Promise<APIResponse> {
    return this.get(ENDPOINTS.users.base);
  }

  async getUserById(id: number | string): Promise<APIResponse> {
    return this.get(ENDPOINTS.users.byId(id));
  }

  async createUser(payload: CreateUserRequest): Promise<APIResponse> {
    return this.post(ENDPOINTS.users.base, { data: payload });
  }

  async updateUser(
    id: number | string,
    payload: Partial<CreateUserRequest>
  ): Promise<APIResponse> {
    return this.patch(ENDPOINTS.users.byId(id), { data: payload });
  }

  async deleteUser(id: number | string): Promise<APIResponse> {
    return this.delete(ENDPOINTS.users.byId(id));
  }
}

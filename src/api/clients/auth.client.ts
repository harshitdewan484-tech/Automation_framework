import { APIResponse } from '@playwright/test';
import { ENDPOINTS } from '@api/endpoints/endpoints';
import { AuthCredentials } from '@api/models/auth.model';
import { BaseApiClient } from './base.client';

export class AuthClient extends BaseApiClient {
  async login(credentials: AuthCredentials): Promise<APIResponse> {
    return this.post(ENDPOINTS.auth.login, { data: credentials });
  }

  async logout(token: string): Promise<APIResponse> {
    return this.post(ENDPOINTS.auth.logout, {
      data: { token },
    });
  }

  async validate(token: string): Promise<APIResponse> {
    return this.post(ENDPOINTS.auth.validate, {
      data: { token },
    });
  }

  /**
   * Logs in and extracts the `token` cookie value from `Set-Cookie`.
   */
  async getAuthToken(credentials: AuthCredentials): Promise<string> {
    const response = await this.login(credentials);
    if (response.status() !== 200) {
      throw new Error(`Auth login failed with status ${response.status()}`);
    }

    const setCookieHeaders = response
      .headersArray()
      .filter((h) => h.name.toLowerCase() === 'set-cookie')
      .map((h) => h.value);

    for (const header of setCookieHeaders) {
      const match = header.match(/token=([^;]+)/);
      if (match) {
        return match[1];
      }
    }

    throw new Error('Auth login succeeded but no token cookie was returned');
  }
}

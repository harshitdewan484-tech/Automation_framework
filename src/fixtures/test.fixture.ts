import {
  APIRequestContext,
  test as base,
  expect,
} from '@playwright/test';
import { envConfig } from '@config/env.config';
import { UsersClient } from '@api/clients/users.client';
import { HomePage } from '@web/pages/home.page';

export interface FrameworkFixtures {
  apiContext: APIRequestContext;
  usersClient: UsersClient;
  homePage: HomePage;
}

export const test = base.extend<FrameworkFixtures>({
  apiContext: async ({ playwright }, use) => {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };

    if (envConfig.apiToken) {
      headers.Authorization = `Bearer ${envConfig.apiToken}`;
    }

    const context = await playwright.request.newContext({
      baseURL: envConfig.apiBaseUrl,
      extraHTTPHeaders: headers,
    });

    await use(context);
    await context.dispose();
  },

  usersClient: async ({ apiContext }, use) => {
    await use(new UsersClient(apiContext));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect };

import {
  APIRequestContext,
  test as base,
  expect,
} from '@playwright/test';
import { envConfig } from '@config/env.config';
import { AuthClient } from '@api/clients/auth.client';
import { RoomsClient } from '@api/clients/rooms.client';
import { BookingsClient } from '@api/clients/bookings.client';
import { MessagesClient } from '@api/clients/messages.client';
import { HomePage } from '@web/pages/home.page';
import { AdminLoginPage } from '@web/pages/admin-login.page';
import { AdminDashboardPage } from '@web/pages/admin-dashboard.page';

export interface FrameworkFixtures {
  apiContext: APIRequestContext;
  authClient: AuthClient;
  roomsClient: RoomsClient;
  bookingsClient: BookingsClient;
  messagesClient: MessagesClient;
  homePage: HomePage;
  adminLoginPage: AdminLoginPage;
  adminDashboardPage: AdminDashboardPage;
}

export interface WorkerFixtures {
  authToken: string;
}

export const test = base.extend<FrameworkFixtures, WorkerFixtures>({
  authToken: [
    async ({ playwright }, use) => {
      const context = await playwright.request.newContext({
        baseURL: envConfig.apiBaseUrl,
        extraHTTPHeaders: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });
      const authClient = new AuthClient(context);
      const token = await authClient.getAuthToken({
        username: envConfig.adminUsername,
        password: envConfig.adminPassword,
      });
      await context.dispose();

      await use(token);
    },
    { scope: 'worker' },
  ],

  apiContext: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      baseURL: envConfig.apiBaseUrl,
      extraHTTPHeaders: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    await use(context);
    await context.dispose();
  },

  authClient: async ({ apiContext }, use) => {
    await use(new AuthClient(apiContext));
  },

  roomsClient: async ({ apiContext }, use) => {
    await use(new RoomsClient(apiContext));
  },

  bookingsClient: async ({ apiContext }, use) => {
    await use(new BookingsClient(apiContext));
  },

  messagesClient: async ({ apiContext }, use) => {
    await use(new MessagesClient(apiContext));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  adminLoginPage: async ({ page }, use) => {
    await use(new AdminLoginPage(page));
  },

  adminDashboardPage: async ({ page }, use) => {
    await use(new AdminDashboardPage(page));
  },
});

export { expect };

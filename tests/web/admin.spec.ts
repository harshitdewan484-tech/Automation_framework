import { test, expect } from '@fixtures/test.fixture';
import { envConfig } from '@config/env.config';

test.describe('Admin Auth (Web)', () => {
  test('should login to admin dashboard with valid credentials', async ({
    adminLoginPage,
    adminDashboardPage,
  }) => {
    await adminLoginPage.open();
    await adminLoginPage.login(
      envConfig.adminUsername,
      envConfig.adminPassword,
    );
    await adminDashboardPage.expectLoaded();
    await expect(adminDashboardPage.roomsLink).toBeVisible();
  });

  test('should show error alert for invalid admin credentials', async ({
    adminLoginPage,
  }) => {
    await adminLoginPage.open();
    await adminLoginPage.login(envConfig.adminUsername, 'wrong-password');
    await adminLoginPage.expectLoginError();
  });
});

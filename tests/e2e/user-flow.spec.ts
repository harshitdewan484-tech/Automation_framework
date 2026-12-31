import { test, expect } from '@fixtures/test.fixture';
import { User } from '@api/models/user.model';

test.describe('Hybrid Web + API Flow (E2E)', () => {
  test('should combine API check with Web navigation', async ({
    usersClient,
    homePage,
  }) => {
    // 1. Verify or seed prerequisite data via API
    const apiResponse = await usersClient.getUserById(1);
    expect(apiResponse.status()).toBe(200);
    const user: User = await apiResponse.json();
    expect(user.id).toBe(1);

    // 2. Execute UI verification via Page Object
    await homePage.open();
    await expect(homePage.header.docsLink).toBeVisible();
  });
});

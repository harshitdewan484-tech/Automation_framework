import { test, expect } from '@fixtures/test.fixture';
import { envConfig } from '@config/env.config';

test.describe('Auth API', () => {
  test('should login with valid admin credentials and set token cookie', async ({
    authClient,
  }) => {
    const response = await authClient.login({
      username: envConfig.adminUsername,
      password: envConfig.adminPassword,
    });
    expect(response.status()).toBe(200);

    const setCookie = response
      .headersArray()
      .find(
        (h) =>
          h.name.toLowerCase() === 'set-cookie' && h.value.includes('token='),
      );
    expect(setCookie?.value).toMatch(/token=[^;]+/);
  });

  test('should reject invalid admin credentials with 403', async ({
    authClient,
  }) => {
    const response = await authClient.login({
      username: envConfig.adminUsername,
      password: 'invalid-password',
    });
    expect(response.status()).toBe(403);
  });
});

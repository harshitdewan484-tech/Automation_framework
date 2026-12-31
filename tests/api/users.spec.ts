import { test, expect } from '@fixtures/test.fixture';
import { User } from '@api/models/user.model';
import { buildUserPayload } from '@data/users.data';

test.describe('Users API', () => {
  test('should fetch list of users', async ({ usersClient }) => {
    const response = await usersClient.getAllUsers();
    expect(response.status()).toBe(200);

    const users: User[] = await response.json();
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toMatchObject({
      id: expect.any(Number),
      email: expect.any(String),
    });
  });

  test('should create a new user', async ({ usersClient }) => {
    const payload = buildUserPayload();
    const response = await usersClient.createUser(payload);
    expect(response.status()).toBe(201);

    const created: User = await response.json();
    expect(created).toMatchObject({
      name: payload.name,
      username: payload.username,
      email: payload.email,
    });
  });
});

import { CreateUserRequest } from '@api/models/user.model';

export function buildUserPayload(
  overrides: Partial<CreateUserRequest> = {}
): CreateUserRequest {
  const uniqueId = Date.now();
  return {
    name: `Test User ${uniqueId}`,
    username: `testuser_${uniqueId}`,
    email: `testuser_${uniqueId}@example.com`,
    ...overrides,
  };
}

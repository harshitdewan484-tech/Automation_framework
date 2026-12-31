import { test, expect } from '@fixtures/test.fixture';
import { ENDPOINTS } from '@api/endpoints/endpoints';
import { BookingListResponse } from '@api/models/booking.model';

test.describe('Bookings API', () => {
  test('should reject unauthenticated booking lookup with 403', async ({
    apiContext,
  }) => {
    const response = await apiContext.get(ENDPOINTS.bookings.base, {
      params: { roomid: 1 },
    });
    expect(response.status()).toBe(403);
  });

  test('should allow authenticated booking lookup for a room', async ({
    bookingsClient,
    authToken,
  }) => {
    const response = await bookingsClient.getBookingsByRoom(1, authToken);
    expect(response.status()).toBe(200);

    const body: BookingListResponse = await response.json();
    expect(Array.isArray(body.bookings)).toBe(true);
  });
});

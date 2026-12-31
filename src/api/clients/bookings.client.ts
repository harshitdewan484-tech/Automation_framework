import { APIResponse } from '@playwright/test';
import { ENDPOINTS } from '@api/endpoints/endpoints';
import { CreateBookingPayload } from '@api/models/booking.model';
import { BaseApiClient } from './base.client';

export class BookingsClient extends BaseApiClient {
  async getBookingsByRoom(
    roomId: number | string,
    token: string,
  ): Promise<APIResponse> {
    return this.get(ENDPOINTS.bookings.base, {
      params: { roomid: roomId },
      headers: { Cookie: `token=${token}` },
    });
  }

  async getBookingById(
    id: number | string,
    token: string,
  ): Promise<APIResponse> {
    return this.get(ENDPOINTS.bookings.byId(id), {
      headers: { Cookie: `token=${token}` },
    });
  }

  async createBooking(payload: CreateBookingPayload): Promise<APIResponse> {
    return this.post(ENDPOINTS.bookings.base, { data: payload });
  }

  async deleteBooking(
    id: number | string,
    token: string,
  ): Promise<APIResponse> {
    return this.delete(ENDPOINTS.bookings.byId(id), {
      headers: { Cookie: `token=${token}` },
    });
  }
}

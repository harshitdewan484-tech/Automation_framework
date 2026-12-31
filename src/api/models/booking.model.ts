export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface Booking {
  bookingid: number;
  roomid: number;
  firstname: string;
  lastname: string;
  depositpaid: boolean;
  bookingdates: BookingDates;
  email?: string;
  phone?: string;
}

export interface BookingListResponse {
  bookings: Booking[];
}

export interface CreateBookingPayload {
  roomid: number;
  firstname: string;
  lastname: string;
  depositpaid: boolean;
  bookingdates: BookingDates;
  email: string;
  phone: string;
}

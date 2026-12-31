import { CreateRoomPayload } from '@api/models/room.model';
import { CreateBookingPayload } from '@api/models/booking.model';
import { CreateMessagePayload } from '@api/models/message.model';

function uniqueSuffix(): string {
  return `${Date.now().toString().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function buildRoomPayload(
  overrides?: Partial<CreateRoomPayload>,
): CreateRoomPayload {
  return {
    roomName: `QA${uniqueSuffix()}`,
    type: 'Single',
    accessible: true,
    description: 'Automated test room created via API',
    image: '/images/room1.jpg',
    roomPrice: 120,
    features: ['WiFi', 'TV'],
    ...overrides,
  };
}

export function buildBookingPayload(
  roomid: number,
  overrides?: Partial<CreateBookingPayload>,
): CreateBookingPayload {
  // Offset far enough into the future to minimize overlap on the shared demo
  const offsetDays = 60 + Math.floor(Math.random() * 250);
  const checkin = new Date();
  checkin.setDate(checkin.getDate() + offsetDays);
  const checkout = new Date(checkin);
  checkout.setDate(checkin.getDate() + 2);

  return {
    roomid,
    firstname: 'QA',
    lastname: `Guest${uniqueSuffix()}`,
    depositpaid: true,
    bookingdates: {
      checkin: formatDate(checkin),
      checkout: formatDate(checkout),
    },
    email: `qa.${uniqueSuffix()}@example.com`,
    phone: '012345678901',
    ...overrides,
  };
}

export function buildMessagePayload(
  overrides?: Partial<CreateMessagePayload>,
): CreateMessagePayload {
  const id = uniqueSuffix();
  return {
    name: `QA User ${id}`,
    email: `qa.msg.${id}@example.com`,
    phone: '012345678901',
    subject: `Automated Enquiry ${id}`,
    description: `This is an automated test enquiry message ${id}.`,
    ...overrides,
  };
}

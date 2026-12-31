export const ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    validate: '/api/auth/validate',
  },
  rooms: {
    base: '/api/room',
    byId: (id: number | string) => `/api/room/${id}`,
  },
  bookings: {
    base: '/api/booking',
    byId: (id: number | string) => `/api/booking/${id}`,
  },
  messages: {
    base: '/api/message',
    byId: (id: number | string) => `/api/message/${id}`,
  },
} as const;

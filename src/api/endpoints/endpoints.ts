export const ENDPOINTS = {
  users: {
    base: '/users',
    byId: (id: number | string) => `/users/${id}`,
  },
} as const;

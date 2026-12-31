# Restful-Booker Platform Test Plan

Target: `https://automationintesting.online` (UI + REST API)

## Verified API Contracts

- `POST /api/auth/login` — Valid credentials return `200` with `Set-Cookie: token=<token>`; invalid credentials return `403`.
- `GET /api/room` — Returns `200` with `{ rooms: Room[] }`.
- `GET /api/room/:id` — Returns `200` with a single `Room`.
- `POST /api/room` (auth cookie) — Creates a room (`201`).
- `DELETE /api/room/:id` (auth cookie) — Deletes a room (`202`).
- `GET /api/booking?roomid=:id` (auth cookie) — Lists bookings for a room; returns `403` without auth.
- `POST /api/booking` — Creates a booking.
- `GET /api/message` — Returns `200` with `{ messages: ContactMessageSummary[] }`.
- `POST /api/message` — Creates a contact message.
- `DELETE /api/message/:id` (auth cookie) — Deletes a contact message.

## Test Scenarios

### API (`tests/api/`)
1. **Auth (`auth.spec.ts`)**
   - Valid admin login returns `200` and sets a `token` cookie.
   - Invalid credentials return `403`.
2. **Rooms (`rooms.spec.ts`)**
   - List all rooms returns `200` and at least one room with valid schema.
   - Fetch room by ID returns `200` with matching `roomid`.
   - Create and delete a room using admin cookie authentication.
3. **Bookings (`bookings.spec.ts`)**
   - Unauthenticated `GET /api/booking?roomid=1` returns `403`.
   - Authenticated `GET /api/booking?roomid=1` returns `200`.

### Web (`tests/web/`)
4. **Home (`home.spec.ts`)**
   - Home page loads and displays available room cards.
   - Contact form submission shows confirmation message containing sender name.
5. **Admin (`admin.spec.ts`)**
   - Admin login with valid credentials navigates to the admin dashboard.
   - Admin login with invalid credentials displays an error alert.

### Hybrid E2E (`tests/e2e/`)
6. **Contact Message Flow (`contact-flow.spec.ts`)**
   - Submit contact enquiry via UI → verify confirmation in UI → verify message appears in `GET /api/message` → delete message via API cleanup.
7. **Room Seed Flow (`room-flow.spec.ts`)**
   - Seed a unique room via `POST /api/room` → verify the room is visible on the public Home page UI → delete the room via `DELETE /api/room/:id` cleanup.

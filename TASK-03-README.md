# ServiceHub — SWYNEX Task 03: Integrate Mock API

## Scope
This is a fictional practice project. The existing Task 1 responsive pages and Task 2 booking form are retained. Task 3 adds a local Node.js mock API and connects the service directory and booking form to it.

## Endpoints
- `GET /api/services` — returns the 24 supplied practice records from `SWYNEX-Build-responsive-pages/data/services.json`.
- `GET /api/bookings` — returns bookings submitted during the current server process.
- `POST /api/bookings` — validates and stores a booking in memory; returns HTTP 201 on success and HTTP 400 for invalid input.

## Setup
1. Install Node.js (version 18 or later recommended).
2. Open a terminal in the repository root (the folder containing `server.js`).
3. Run `node server.js`.
4. Open `http://localhost:3000` and choose Services or Booking.
5. Stop the server with Ctrl+C.

No third-party package, API key, real account, or production service is used.

## Original-to-output workflow
1. Preserve `SWYNEX-Build-responsive-pages/input/practice-data.csv` as the supplied original.
2. Preserve all five field names and values in `data/services.json`.
3. Serve those records through `GET /api/services`; the directory and booking dropdown fetch this endpoint and show loading/error states.
4. Submit the existing booking form to `POST /api/bookings`; the server validates required fields and the selected service.
5. Use `GET /api/bookings` to inspect in-memory submissions.
6. Run `node tests/task03-api-tests.mjs` while the server is running.

## Data dictionary and assumptions
- `service_id`: synthetic identifier, preserved as text.
- `name`: fictional sample name.
- `duration_min`: duration in minutes.
- `price`: numeric practice value; no currency is specified, so no currency symbol is added.
- `available_slot`: supplied slot text, retained as provided.
- Booking name must contain at least 3 characters; email must match a basic email pattern; phone must contain exactly 10 digits.
- Booking date must be today or later; time must be one of 09:00, 11:00, or 15:30.
- A booking must reference a service ID from the supplied service list.
- Booking records are stored in server memory and are cleared when the server restarts.

## Limitations
- This is a mock/local API, not a production backend.
- Booking storage is in memory, not a persistent database.
- No authentication, payment, email notification, or real appointment availability check is implemented.
- Sample service names and values are synthetic practice inputs only.

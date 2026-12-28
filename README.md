# FitConnect

[![CI](https://github.com/mohsen-bernaoui/fitness-coaching-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/mohsen-bernaoui/fitness-coaching-platform/actions/workflows/ci.yml)

A coaching app for gyms and personal trainers. A trainer writes workout and meal plans, a client logs the work, and both see whether it is paying off.

![Client progress](docs/screenshots/client-progress.png)

![A client's workout plan](docs/screenshots/client-workouts.png)

| Trainer's clients | Workout plans |
| --- | --- |
| ![Clients](docs/screenshots/trainer-clients.png) | ![Workout plans](docs/screenshots/trainer-workouts.png) |

| Admin dashboard | Progress across the platform |
| --- | --- |
| ![Dashboard](docs/screenshots/admin-dashboard.png) | ![Progress](docs/screenshots/admin-progress.png) |

## The weekly check-in

Once a week a client says how it went: energy, weight, sleep and anything on their mind. Their coach sees who is
waiting, answers, and the answer stays next to that week. One check-in per client and week; once the coach has
answered, it can no longer be edited.

| Client | Coach |
| --- | --- |
| ![A client filling the weekly check-in](docs/screenshots/client-checkin.png) | ![Check-ins waiting for the coach](docs/screenshots/trainer-checkins.png) |

## Run it

You need Docker.

```bash
docker compose up --build
```

Open <http://localhost:4600>. The sign-in page has one-click demo accounts for a trainer, a client and an administrator. All demo accounts use the password `Demo-pass-2026`.

The demo data is made up and meant for your own machine. Set `SEED_DEMO=false` and give `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `SESSION_SECRET` in `.env` (see `.env.example`) anywhere else.

## What it does

| Role | Can |
| --- | --- |
| Trainer | Take on clients who have no coach, write and assign workout and meal plans, follow each client's progress |
| Client | See assigned plans, log workouts, meals and body measurements, edit goals and dietary restrictions |
| Administrator | See every account, plan and progress entry, move clients between trainers, disable or delete accounts |

## Who can see what

The rules live in the API, and tests in [api/test](api/test/api.test.js) try to break them.

- A trainer reads and changes only their own clients and the plans they wrote. The ownership condition is part of each database query.
- Only a client's own coach can read or answer their check-ins.
- A client reaches only the plans assigned to them. Who they are comes from the session, never from the request.
- Two trainers claiming the same client at once: one succeeds, the other gets `409`.
- The list of clients without a coach shows names and level, no phone number or body data.
- Request bodies are filtered to named fields, so nobody can set an owner or a role.
- Sessions are `HttpOnly`, `SameSite=Strict` cookies. A disabled account loses access on its next request.
- Administrators cannot be created through sign-up.

## Built with

React 18, TypeScript, Vite, Tailwind and shadcn/ui; Node 24, Express 5, Mongoose and MongoDB 7; Docker Compose, nginx, Playwright with axe, GitHub Actions.

## Tests

```bash
cd api && npm test          # needs MongoDB on localhost:27017
docker compose up -d --build --wait
cd e2e && npm ci && npx playwright install chromium && npx playwright test
```

## Known limits

- TypeScript strict mode is off in the web app, and many API responses are still typed as `any`.
- The web bundle is one large file; it is not split by role.
- No password reset, email, payments or file uploads.
- Tried in Chromium at desktop and phone widths. Not tested with a screen reader or on a physical phone.

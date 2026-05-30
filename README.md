# CareShift — UK Care Staffing Marketplace MVP

Direct marketplace connecting **care providers** (homes, hospitals, domiciliary agencies) with **carers** for open shifts — without traditional agency margins. Platform fee: **5% on confirmed shifts** (hybrid model; subscriptions deferred).

## Product summary

| User | Goal |
|------|------|
| **Providers** | Post shifts, review applicants, confirm carers |
| **Carers** | Browse shifts, apply, manage profile & compliance |
| **Admin** | Verify users, moderate shifts, review compliance placeholders |

## Architecture

- **Monorepo** (npm workspaces): `apps/frontend`, `apps/backend`, `packages/shared`
- **Frontend**: Angular 19 standalone + Tailwind + reactive forms + signals/services (no NgRx)
- **Backend**: NestJS modular REST API + Prisma + PostgreSQL
- **Auth**: JWT bearer tokens + role guards (`CARER`, `PROVIDER`, `ADMIN`)
- **Domain modules**: auth, users, profiles, shifts, applications, notifications, billing (fee-ready), admin, uploads (compliance placeholder)

```
┌─────────────┐     REST/JWT      ┌─────────────┐     Prisma      ┌────────────┐
│   Angular   │ ────────────────► │   NestJS    │ ──────────────► │ PostgreSQL │
│  (4200)     │                   │  (3000)     │                 │  (5432)    │
└─────────────┘                   └─────────────┘                 └────────────┘
```

## Folder structure

```
agency/
├── apps/
│   ├── backend/          # NestJS API
│   │   ├── prisma/       # schema, migrations, seed
│   │   └── src/          # feature modules
│   └── frontend/         # Angular app
│       └── src/app/
│           ├── core/     # auth, API, guards, interceptors
│           ├── features/ # carer, provider, admin, public
│           └── shared/   # layout, loading/empty/error states
├── packages/
│   └── shared/           # shared enums & constants
├── docker-compose.yml
└── package.json
```

## Assumptions

- UK market; MVP does not implement full IR35/worker classification logic
- Email/SMS notifications deferred; in-app notifications implemented
- Stripe payments deferred; `PaymentTransaction` + `BillingService` calculate fees
- Geo search, ratings, subscriptions, real-time chat deferred (schema placeholders for messaging)
- Carers/providers self-register; admin accounts are seeded only
- Simple hour estimation from start/end times when `hoursEstimated` is missing

## Included now vs deferred

| Included (MVP foundation) | Deferred (see Future Work) |
|---------------------------|----------------------------|
| Auth + roles + JWT | Stripe checkout & webhooks |
| Carer/provider profiles | Email/SMS (SendGrid/Twilio) |
| Shift CRUD + browse | Geo/radius search |
| Applications + confirm booking | Real-time messaging UI |
| Admin verification | Provider subscriptions (Pro) |
| In-app notifications | Ratings & reviews |
| Compliance doc structure + upload API | Urgent shift broadcast |
| 5% fee calculation on confirm | Full payment collection |
| Docker Postgres + seed users | Reporting/analytics dashboard |

## Prerequisites

- Node.js 20+
- Docker (for PostgreSQL)
- npm 10+

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL
npm run db:up

# 3. Backend env
cp apps/backend/.env.example apps/backend/.env

# 4. Migrate & seed
npm run db:migrate
npm run db:seed

# 5. Run API + frontend (two terminals or one)
npm run dev
```

- **Frontend**: http://localhost:4200  
- **API**: http://localhost:3000/api/v1  
- **Health**: http://localhost:3000/api/v1/health  

### Seed accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@caremarketplace.local | Password123! |
| Provider | provider@caremarketplace.local | Password123! |
| Carer | carer@caremarketplace.local | Password123! |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Backend + frontend concurrently |
| `npm run dev:backend` | Nest watch mode |
| `npm run dev:frontend` | `ng serve` |
| `npm run build` | Build shared, backend, frontend |
| `npm run db:up` / `db:down` | Docker Compose Postgres |
| `npm run db:migrate` | Prisma migrate dev |
| `npm run db:seed` | Seed demo users & shift |
| `npm run db:studio` | Prisma Studio |
| `npm run test` | Backend Jest + frontend Karma |

## Environment variables

See root [`.env.example`](.env.example) and [`apps/backend/.env.example`](apps/backend/.env.example).

Key backend vars: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, `PLATFORM_FEE_PERCENT`.

Frontend API URL: [`apps/frontend/src/environments/environment.ts`](apps/frontend/src/environments/environment.ts).

## API overview

| Area | Endpoints |
|------|-----------|
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| Profiles | `GET/PATCH /profiles/carer/me`, `GET/PATCH /profiles/provider/me` |
| Shifts | `GET /shifts`, `POST /shifts`, `GET /shifts/provider/mine`, `POST /shifts/:id/publish` |
| Applications | `POST /applications/shifts/:id`, `PATCH /applications/:id/status`, `POST .../confirm/:carerId` |
| Notifications | `GET /notifications`, `PATCH /notifications/:id/read` |
| Billing | `GET /billing/shifts/:id/preview` |
| Admin | `GET /admin/dashboard`, verification patches |
| Uploads | `POST /uploads/compliance/:type` (multipart) |

## Payment fee example

12h × £14/hr → shift total **£168** → 5% fee **£8.40** → provider payable **£176.40**.

Implemented in `BillingService.calculateBreakdown()` and persisted on booking confirm.

### Extending payments (Stripe)

1. Add `STRIPE_SECRET_KEY` and webhook secret to `.env`
2. On shift `COMPLETED` + `PaymentStatus.READY`, create Stripe PaymentIntent for `providerPayable`
3. Store `stripePaymentId` on `PaymentTransaction`
4. Webhook handler updates status to `PAID`
5. Optional: separate Connect accounts for carer payouts later

### Extending notifications

1. Inject `NotificationsService` (already used on apply/confirm)
2. Add email provider module; subscribe to same events
3. Add user notification preferences table
4. Optional: WebSocket gateway for live in-app feed

### Extending messaging

`MessageThread`, `Message`, `MessageThreadParticipant` models exist. Add `MessagesModule` with REST + later Socket.io or SSE.

## Workflow statuses

- **Shift**: `DRAFT` → `OPEN` → `IN_REVIEW` → `CONFIRMED` → `COMPLETED` / `CANCELLED`
- **Application**: `APPLIED` → `SHORTLISTED` → `ACCEPTED` / `REJECTED` / `WITHDRAWN`
- **Verification**: `PENDING` → `VERIFIED` / `REJECTED`

## Future work

- Stripe integration & payout splits
- Email/SMS notification delivery
- Provider subscription tiers (Pro)
- Geo search & map view
- Urgent shift broadcast to matched carers
- Ratings/reviews post-shift
- Enhanced compliance review UI & expiry alerts
- Umbrella/payroll partner integrations
- Mobile apps (Capacitor or native)

## License

Private — starter MVP foundation for CareShift.

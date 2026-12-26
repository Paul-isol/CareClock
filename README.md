# CareClock

A **Medication Adherence & Tracking Web Application** built on the **MERN stack** (MongoDB, Express, React, Node.js) with TypeScript. CareClock is designed to help patients—especially elderly users and individuals managing chronic conditions—maintain clear medication schedules, avoid missed doses, and keep accurate adherence logs for doctor consultations.

---

## Table of Contents

- [Project Description & Features](#project-description--features)
- [Technologies Used & Architecture](#technologies-used--architecture)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Installation & Execution Instructions](#installation--execution-instructions)
- [Visual Preview & Demonstration](#visual-preview--demonstration)
- [Testing & Known Limitations](#testing--known-limitations)
- [Code0 Usage Experience](#code0-usage-experience)

---

## Project Description & Features

Managing multiple daily prescriptions can be stressful and error-prone. CareClock combines a calm, high-contrast editorial interface (inspired by the project's **paper.design** layout) with clinically reliable tracking guardrails so patients, caregivers, and physicians share one trustworthy record.

### Core Features

1. **Separated Public Site & Patient App**
   - Public marketing landing page (`/`) and philosophy page (`/philosophy`) using a dedicated `Layout`.
   - Standalone editorial authentication pages (`/signin`, `/signup`) using `AuthLayout`.
   - Focused, distraction-free patient app (`/dashboard`, `/history`) using `DashboardLayout`, protected behind authentication.
   - The **Open App** action is only shown in navigation when the user is signed in.
2. **Medication Dashboard (CRUD + Safe Archiving)**
   - Add, edit, view, archive, and restore medications, dosages, instructions, and recurring schedules (`HH:mm` + `daysOfWeek` `1–7`).
   - **No hard deletes:** Medications are archived by setting `isActive: false` so historical dose logs remain permanently intact for doctor consultations.
3. **Accessible Alert System**
   - High-contrast, large-touch-target reminder banner (`DoseAlertBanner`) for due `PENDING` doses.
   - One-click **Taken** and **Skipped** logging with immediate toast feedback.
4. **Timezone-Accurate Scheduling & 2-Hour Grace Period**
   - All daily schedule generation and reminder timestamps are computed using the patient's stored IANA `users.timezone` rather than the server's local clock.
   - Any unanswered `PENDING` dose past `scheduledFor + 2 hours` automatically transitions to `MISSED`.
5. **Chronological Medication History (Consultation View)**
   - Filterable log of `TAKEN`, `MISSED`, `SKIPPED`, and `PENDING` doses with live adherence rate KPIs.
   - Print-ready styling (`window.print()`) for bringing clean summaries to medical appointments.

---

## Technologies Used & Architecture

### Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, Axios, Lucide React, React Hot Toast |
| **Backend** | Node.js, Express 5, TypeScript, `tsx`, `cookie-parser`, `cors`, `dotenv` |
| **Database & ODM** | MongoDB, Mongoose 9 |
| **Authentication** | JWT (HTTP-only cookies + `Authorization: Bearer` support), `bcryptjs` |
| **Design System** | paper.design (inspected via Paper MCP), Google Fonts (`Cormorant Garamond` & `DM Sans`) |

### Application Architecture

```mermaid
flowchart LR
    subgraph Client ["client/ (React + Vite + TypeScript)"]
        Pages["Pages: Home, Philosophy, SignIn, SignUp, Dashboard, History"]
        Context["AuthContext (session via /api/auth/me)"]
        API["Axios API Layer (withCredentials: true)"]
        Pages --> Context
        Pages --> API
    end

    subgraph Server ["server/ (Express + TypeScript)"]
        Routes["Routes: /api/auth, /api/medications, /api/dose-logs"]
        MW["Middlewares: protect (JWT), notFound, errorHandler"]
        Ctrl["Controllers: auth, medication, doseLog"]
        Util["Utils: timezone.ts, doseScheduler.ts"]
        Routes --> MW --> Ctrl --> Util
    end

    DB[("MongoDB\nusers, medications,\nmedication_schedules, dose_logs")]

    API <-->|"HTTP / JSON + Cookie"| Routes
    Ctrl <-->|"Mongoose"| DB
    Util <-->|"Mongoose"| DB
```

### Folder Structure

```text
CareClock/
├── AGENTS.md
├── README.md
├── client/
│   ├── public/images/              # Editorial assets used in hero, pillars & auth pages
│   └── src/
│       ├── api/                    # Axios instance & typed API modules (auth, medications, doseLogs)
│       ├── components/
│       │   ├── alerts/             # DoseAlertBanner
│       │   ├── dashboard/          # MedicationCard, MedicationModal
│       │   ├── history/            # AdherenceLogTable
│       │   ├── home/               # Landing page editorial sections
│       │   ├── layout/             # Layout, DashboardLayout, AuthLayout, Navbar, Footer
│       │   └── ui/                 # Button, LinkButton, SectionHeading
│       ├── context/                # AuthContext
│       ├── data/                   # Static landing content & weekday constants
│       ├── pages/                  # Home, Philosophy, SignIn, SignUp, Dashboard, History
│       ├── types/                  # Shared TypeScript interfaces
│       ├── App.tsx
│       ├── index.css               # Tailwind v4 @theme design tokens
│       └── main.tsx
└── server/
    └── src/
        ├── config/db.ts            # MongoDB connection helper
        ├── controllers/            # authController, medicationController, doseLogController
        ├── middlewares/            # authMiddleware (protect), errorMiddleware
        ├── models/                 # User, Medication, MedicationSchedule, DoseLog
        ├── routes/                 # authRoutes, medicationRoutes, doseLogRoutes
        ├── utils/                  # timezone.ts, doseScheduler.ts
        └── server.ts               # Express entry point
```

---

## API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register user with `fullName`, `email`, `password`, and optional `timezone` |
| `POST` | `/api/auth/login` | Public | Authenticate user and set HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | Protected | Return current authenticated user profile |
| `PATCH` | `/api/auth/me` | Protected | Update `fullName` and/or `timezone` |

### Medications (`/api/medications`) — *All Protected*
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/medications` | List user's medications with schedules (supports `?active=true\|false`) |
| `POST` | `/api/medications` | Create medication and optional schedule list |
| `GET` | `/api/medications/:id` | Get a single medication and its schedules |
| `PUT` | `/api/medications/:id` | Update medication details and/or replace schedules |
| `PATCH` | `/api/medications/:id/archive` | Soft-archive medication (`isActive: false`) |
| `PATCH` | `/api/medications/:id/restore` | Restore archived medication (`isActive: true`) |

### Dose Logs (`/api/dose-logs`) — *All Protected*
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dose-logs/today` | Sync today's local-timezone doses, sweep overdue doses to `MISSED`, return due alerts |
| `GET` | `/api/dose-logs` | Chronological history (`status`, `medicationId`, `from`, `to`, `limit`) + adherence summary |
| `PATCH` | `/api/dose-logs/:id` | Log a dose as `TAKEN`, `SKIPPED`, or `MISSED` with optional `notes` |
| `POST` | `/api/dose-logs/sync-missed` | Trigger a manual overdue-dose sync for the authenticated user |

### Health Check
- `GET /api/health` — Returns `{ status: "ok", service: "CareClock API" }`.

---

## Database Schema

Four Mongoose collections with strict validation and document references:

- **`users`**: `fullName`, `email` (unique, lowercase), `password` (`select: false`), `timezone` (default `'UTC'`), `createdAt`.
- **`medications`**: `userId` (ref `User`), `name`, `dosage`, `instructions?`, `startDate`, `endDate?`, `isActive` (default `true`). Indexed on `{ userId: 1, isActive: 1 }`.
- **`medication_schedules`**: `medicationId` (ref `Medication`), `reminderTime` (validated `HH:mm` 24-hour format), `daysOfWeek` (validated integer array `1–7`, where `1 = Mon` and `7 = Sun`).
- **`dose_logs`**: `userId` (ref `User`), `medicationId` (ref `Medication`), `scheduleId` (ref `MedicationSchedule`), `scheduledFor`, `status` (`PENDING` | `TAKEN` | `MISSED` | `SKIPPED`), `takenAt?`, `notes?`. Compound index on `{ userId: 1, scheduledFor: -1 }` for fast adherence history queries.

---

## Installation & Execution Instructions

### Prerequisites
- **Node.js** `>= 20` (LTS recommended)
- **MongoDB** (local instance or MongoDB Atlas cluster)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd CareClock
```

### 2. Configure & start the backend (`server/`)

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/careclock
JWT_SECRET=replace_with_a_strong_random_secret
ALLOWED_ORIGINS=http://localhost:5173
NODE_ENV=development
```

Start the development server:

```bash
npm run dev
```

The API runs at `http://localhost:3001`.

### 3. Configure & start the frontend (`client/`)

In a new terminal:

```bash
cd client
npm install
```

*(Optional)* Create `client/.env` if your API runs on a different URL:

```env
VITE_API_URL=http://localhost:3001/api
```

Start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build Commands

```bash
# Client production build (TypeScript check + Vite bundle)
cd client && npm run build

# Server TypeScript check / build
cd server && npx tsc --noEmit
cd server && npm run build
```

---

## Visual Preview & Demonstration

CareClock's visual assets live in `client/public/images/` and are paired with the `Cormorant Garamond` + `DM Sans` editorial theme (`#F4EFE9` warm ivory, `#1A1A1A` ink):

| Landing Hero | Medication Dashboard Pillar |
| :---: | :---: |
| ![CareClock hero scene](client/public/images/hero-careclock.png) | ![CareClock schedule pillar](client/public/images/pillar-dashboard.png) |

| Accessible Alerts Pillar | Consultation History Pillar |
| :---: | :---: |
| ![CareClock alerts pillar](client/public/images/pillar-alerts.png) | ![CareClock history pillar](client/public/images/pillar-history.png) |

### Short Demonstration Flow
1. Visit `/` to browse the CareClock editorial landing page (**Sign In** and **Sign Up** are shown; **Open App** stays hidden while signed out).
2. Register an account on `/signup` with your local timezone (auto-detected from the browser).
3. You are redirected to `/dashboard` inside the dedicated `DashboardLayout` shell.
4. Click **Add Medication**, enter a dosage, instructions, reminder time (`HH:mm`), and days (`Mon–Sun`), then save.
5. Respond to due reminders from the high-contrast alert banner with **Taken** or **Skipped**.
6. Archive completed medications without deleting their historical logs.
7. Open `/history` to filter `TAKEN` / `MISSED` / `SKIPPED` / `PENDING` records, check your adherence rate, and print a consultation summary.

> *Tip:* Replace or extend this section with recorded app screenshots or a short GIF walkthrough once deployed.

---

## Testing & Known Limitations

### Verification Performed
- **Client build & type check:** `cd client && npm run build` (`tsc -b && vite build`) — passes cleanly with **0 errors**.
- **Server strict TypeScript check:** `cd server && npx tsc --noEmit` — passes cleanly with **0 errors**.

### Known Limitations
- **No automated test suite yet:** Unit, integration (API), and end-to-end (browser) tests have not been added yet.
- **On-demand missed-dose sweep:** Overdue `PENDING` doses transition to `MISSED` when `/api/dose-logs/today`, `/api/dose-logs`, or `POST /api/dose-logs/sync-missed` is called rather than via a scheduled background cron worker.
- **In-app alerts only:** Reminders appear inside the CareClock web UI; SMS, email, and push notifications are not yet implemented.
- **Single-role accounts:** Caregiver multi-user linking and doctor portal sharing are planned future enhancements.
- **Static landing contact/newsletter forms:** The footer enquiry and newsletter forms display confirmation toasts on the client and are not yet persisted to MongoDB.

---

## Code0 Usage Experience

Using **Code0** throughout CareClock's development accelerated both design fidelity and full-stack consistency while keeping code modular and strictly typed. 

1. **Helped Reviewing PRs**
   
2. **Found Security Vulnerabilities**
   
3. **Helped to Write Tests**
  

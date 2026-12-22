# AGENTS.md

## 1. Project Overview
This project is a **Medication Adherence & Tracking Web Application** designed to help patients—especially elderly users and individuals with chronic conditions—manage complex medication schedules, avoid missed doses, and maintain accurate adherence logs for doctor consultations.

---

## 2. Core Features
1. **Patient Dashboard (CRUD):** Create, read, update, and archive medications, dosages, instructions, and frequencies.
2. **Alert System:** A clear, accessible React notification UI that reminds patients when a dose is due and allows one-click logging (`Taken` / `Skipped`).
3. **Medication History:** A chronological log of `TAKEN` vs. `MISSED` doses, structured for easy review during medical consultations.

---

## 3. Tech Stack
* **Frontend:** React (Vite), TypeScript, Tailwind CSS
* **Backend:** Node.js, Express (or Fastify), TypeScript
* **Database & ORM:** PostgreSQL with Prisma ORM
* **Design System:** paper.design (accessed via MCP)
* **Validation & Types:** Zod (shared schemas between frontend and backend where applicable)

---

## 4. Folder Structure
Follow this monorepo/split structure to keep frontend, backend, and database concerns cleanly separated:

```text
.
├── AGENTS.md
├── client/                     # React + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/         # Reusable UI components (aligned with paper.design)
│   │   │   ├── alerts/         # Medication reminder notification UI
│   │   │   ├── dashboard/      # Medication cards, CRUD modals/forms
│   │   │   └── history/        # Adherence logs and doctor consultation views
│   │   ├── hooks/              # Custom React hooks (e.g., useMedications, useAlerts)
│   │   ├── pages/              # Top-level route views
│   │   ├── services/           # API client wrappers
│   │   ├── types/              # Frontend TypeScript interfaces
│   │   └── App.tsx
│   ├── tailwind.config.js      # Tokens mapped from paper.design
│   └── package.json
├── server/                     # Node.js + TypeScript + Prisma
│   ├── prisma/
│   │   ├── schema.prisma       # PostgreSQL database schema
│   │   └── migrations/         # Prisma migration history
│   ├── src/
│   │   ├── controllers/        # Route handlers (medications, schedules, logs)
│   │   ├── middleware/         # Auth, error handling, request validation
│   │   ├── routes/             # API route definitions
│   │   ├── services/           # Business logic (timezone handling, missed-dose checks)
│   │   ├── utils/              # Prisma client instance & helpers
│   │   └── index.ts            # Server entry point
│   └── package.json
└── README.md
```

---

## 5. Design System & UI Rules (Paper.design via MCP)
* **Source of Truth:** The UI and design system are managed in **paper.design**.
* **Mandatory MCP Workflow:** Before creating, modifying, or styling any frontend component or layout, **always inspect the user's Paper design through the connected Paper MCP server**.
* **Strict Fidelity:**
  * Match spacing, typography, color tokens, radii, and component hierarchy directly from the Paper design fetched via MCP.
  * Map Paper design tokens into `client/tailwind.config.js` rather than using arbitrary inline styles.
  * Do **not** invent custom styles, arbitrary colors, or generic boilerplate layouts when a Paper design exists.
  * If a screen or component is missing from the current Paper MCP context, ask the user for the specific Paper frame/node reference before proceeding.
* **Accessibility Priority:** Because the primary audience includes elderly patients, preserve high contrast, generous touch targets, and clear visual states for medication alerts as defined in the Paper design.

---

## 6. Database Schema (PostgreSQL / Prisma)
Maintain strict referential integrity across these four core tables in `server/prisma/schema.prisma`:

* **`users`**: `id (UUID PK)`, `full_name`, `email (UNIQUE)`, `password_hash`, `timezone (DEFAULT 'UTC')`, `created_at`
* **`medications`**: `id (UUID PK)`, `user_id (FK -> users.id)`, `name`, `dosage`, `instructions`, `start_date`, `end_date (nullable)`, `is_active (BOOLEAN DEFAULT TRUE)`
* **`medication_schedules`**: `id (UUID PK)`, `medication_id (FK -> medications.id)`, `reminder_time (TIME)`, `days_of_week (INT[])`
* **`dose_logs`**: `id (UUID PK)`, `user_id (FK -> users.id)`, `medication_id (FK -> medications.id)`, `schedule_id (FK -> medication_schedules.id)`, `scheduled_for (TIMESTAMP)`, `status (ENUM: 'PENDING' | 'TAKEN' | 'MISSED' | 'SKIPPED')`, `taken_at (nullable)`, `notes (nullable)`

---

## 7. Critical Engineering Guardrails
* **No Hard Deletes on Medications:** Always archive medications by setting `is_active = FALSE` so historical `dose_logs` remain intact for doctor consultations.
* **Timezone Accuracy:** Always compute and trigger schedule reminders using the patient's stored `users.timezone`, never the server's local timezone.
* **Missed Dose Handling:** Any `PENDING` dose log past its `scheduled_for` timestamp plus the configured grace period (e.g., 2 hours) must transition to `MISSED`.
* **Query Performance:** Keep a composite index on `dose_logs(user_id, scheduled_for)` in `schema.prisma` (`@@index([user_id, scheduled_for])`) to ensure fast history and adherence report queries.
* **Prisma Workflow:** Run `npx prisma generate` after any schema change and use `npx prisma migrate dev` for local schema updates.

---

## 8. Agent Workflow Expectations
1. **Plan First:** Read `server/prisma/schema.prisma` and fetch the relevant `paper.design` specs via MCP before editing files.
2. **Keep Changes Scoped:** Implement one vertical feature slice (e.g., Prisma query + API route + React component) cleanly before moving to the next.
3. **Verify:** Run TypeScript type-checks (`tsc --noEmit`), verify API contracts, and double-check UI alignment against the Paper MCP output before finishing a task.
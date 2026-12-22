# AGENTS.md

## 1. Project Overview

This project is a **Medication Adherence & Tracking Web Application** built on the **MERN stack**. It is designed to help patients—especially elderly users and individuals with chronic conditions—manage complex medication schedules, avoid missed doses, and maintain accurate adherence logs for doctor consultations.

## 2. Core Features

1. **Patient Dashboard (CRUD):** Create, read, update, and archive medications, dosages, instructions, and frequencies.
2. **Alert System:** A clear, accessible React notification UI that reminds patients when a dose is due and allows one-click logging (`Taken` / `Skipped`).
3. **Medication History:** A chronological log of `TAKEN` vs. `MISSED` doses, structured for easy review during medical consultations.

## 3. Tech Stack (MERN)

* **Frontend:** React, TypeScript, Tailwind CSS
* **Backend:** Node.js, Express, TypeScript
* **Database & ODM:** MongoDB with Mongoose
* **Design System:** paper.design (accessed via MCP)
* **Validation:** Zod (or Mongoose schema validation)

## 4. Folder Structure

The repository is organized into three top-level workspaces. Internal subfolder organization is managed by the user—follow existing patterns inside each directory:

```text
.
├── AGENTS.md
├── client/        # React + TypeScript + Tailwind CSS frontend
├── server/        # Node.js + Express + MongoDB/Mongoose backend
├── agent/         # AI agent configurations, prompts, or workflows
└── README.md
```

## 5. Design System & UI Rules (Paper.design via MCP)

* **Source of Truth:** The UI and design system are managed in **paper.design**.
* **Mandatory MCP Workflow:** Before creating, modifying, or styling any frontend component or layout, **always inspect the user's Paper design through the connected Paper MCP server**.
* **Strict Fidelity:**
  * Match spacing, typography, color tokens, radii, and component hierarchy directly from the Paper design fetched via MCP.
  * Map Paper design tokens into the Tailwind configuration rather than using arbitrary inline styles.
  * Do **not** invent custom styles, arbitrary colors, or generic boilerplate layouts when a Paper design exists.
  * If a screen or component is missing from the current Paper MCP context, ask the user for the specific Paper frame/node reference before proceeding.
* **Accessibility Priority:** Because the primary audience includes elderly patients, preserve high contrast, generous touch targets, and clear visual states for medication alerts as defined in the Paper design.

## 6. Database Schema (MongoDB / Mongoose)

Maintain clean document references across these four core collections:

* **`users`**: `_id (ObjectId)`, `fullName (String)`, `email (String, unique)`, `password (String)`, `timezone (String, default: 'UTC')`, `createdAt (Date)`
* **`medications`**: `_id (ObjectId)`, `userId (ObjectId ref: 'User')`, `name (String)`, `dosage (String)`, `instructions (String, optional)`, `startDate (Date)`, `endDate (Date, optional)`, `isActive (Boolean, default: true)`
* **`medication_schedules`**: `_id (ObjectId)`, `medicationId (ObjectId ref: 'Medication')`, `reminderTime (String, e.g. '08:00')`, `daysOfWeek ([Number], 1-7)`
* **`dose_logs`**: `_id (ObjectId)`, `userId (ObjectId ref: 'User')`, `medicationId (ObjectId ref: 'Medication')`, `scheduleId (ObjectId ref: 'MedicationSchedule')`, `scheduledFor (Date)`, `status (Enum: 'PENDING' | 'TAKEN' | 'MISSED' | 'SKIPPED')`, `takenAt (Date, optional)`, `notes (String, optional)`

## 7. Critical Engineering Guardrails

* **No Hard Deletes on Medications:** Always archive medications by setting `isActive: false` so historical `dose_logs` remain intact for doctor consultations.
* **Timezone Accuracy:** Always compute and trigger schedule reminders using the patient's stored `users.timezone`, never the server's local timezone.
* **Missed Dose Handling:** Any `PENDING` dose log past its `scheduledFor` timestamp plus the configured grace period (e.g., 2 hours) must transition to `MISSED`.
* **Query Performance:** Define a compound index on `dose_logs` (`{ userId: 1, scheduledFor: -1 }`) in Mongoose to ensure fast history and adherence report queries.
* **Schema Validation:** Enforce strict Mongoose schemas and validate incoming API payloads before writing to MongoDB.

## 8. Agent Workflow Expectations

1. **Plan First:** Review the existing Mongoose models in `server/` and fetch the relevant `paper.design` specs via MCP before editing files.
2. **Respect Existing Structure:** Do not reorganize the user's internal folders inside `client/`, `server/`, or `agent/`.
3. **Keep Changes Scoped:** Implement one vertical feature slice (e.g., Mongoose model/route + React component) cleanly before moving to the next.
4. **Verify:** Run TypeScript type-checks (`tsc --noEmit`), verify API contracts, and double-check UI alignment against the Paper MCP output before finishing a task.
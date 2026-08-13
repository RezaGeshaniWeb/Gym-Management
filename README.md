# Gym Management System (FitOps)

**Online Demo:** [https://gym-management-nine-eosin.vercel.app/](https://gym-management-nine-eosin.vercel.app/)

A modern, client-side gym management dashboard for tracking members, membership plans, attendance, payments, and business reports. Built with Next.js (App Router), React, TypeScript, Tailwind CSS, Material UI, Zustand, and i18next.

All data is stored in the browser via `localStorage` — no backend or database is required. Open the app, manage your gym, and everything persists across sessions.

---

## Overview

FitOps is a full-featured gym operations panel designed for small to mid-size fitness centers. It gives staff a single place to:

- Register and manage members
- Create and assign membership plans
- Record daily check-ins and check-outs
- Track payments and revenue
- Review active/expired memberships and attendance insights

The UI supports **English (LTR)** and **Persian (RTL)**, plus **light** and **dark** themes. Language and theme preferences are saved automatically.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS, Material UI (MUI) |
| State | Zustand |
| i18n | i18next / react-i18next |
| Persistence | Browser `localStorage` |
| RTL support | Emotion cache + stylis-plugin-rtl |

---

## Features

### Dashboard

- Overview of gym performance at a glance
- Key statistics:
  - Total members
  - Active memberships
  - Expired memberships
  - Today's attendance count
  - Monthly revenue
- Recent activity feed (new members, check-ins/check-outs, payments)

### Members Management

- Full CRUD: add, edit, view, and delete members
- Member profile fields:
  - Full name, phone, email
  - Gender (male / female / other)
  - Age
  - Membership plan
  - Join date, membership start & end dates
  - Notes
- Search by name or phone
- Filter by membership status (active / expired / all)
- Filter by gender
- Sort by name, phone, join date, membership end date, or age
- Profile modal for quick member details
- Confirmation dialog before delete

### Membership Plans

- Create, edit, and delete membership plans
- Default plans included out of the box:
  - Monthly
  - Quarterly
  - Semi Annual
  - Annual
- Custom plans with name, duration (months), and price
- Assign a plan to a member with a chosen start date (end date calculated automatically)
- Distinguishes default vs custom plans

### Attendance Tracking

- Check-in and check-out for selected members
- Today's attendance list with status (in gym / checked out)
- Full attendance history with search by member name
- Duplicate check-in prevention (same member cannot check in twice in one day)
- Guardrails for check-out without check-in and already checked-out members
- Success and error feedback via snackbars

### Payments

- Record, edit, and delete member payments
- Payment methods: cash, card, transfer
- Fields: member, amount, date, method, notes
- Search payment history by member name or notes
- Revenue statistics:
  - This month's revenue
  - All-time revenue
  - Payment count for the current month
- Form validation for required fields

### Reports

- Active members list with plan and end date
- Expired memberships list
- Monthly revenue breakdown
- Attendance report (check-ins today and this month)
- Summary stat cards for quick business insights

### Theme & Localization

- Light / dark theme toggle (persisted)
- English (LTR) and Persian (RTL) language switch (persisted)
- Locale-aware number, currency, and date formatting
- Responsive layout with collapsible sidebar on mobile

### Data Persistence

- Client-side storage via a dedicated storage service
- Zustand stores for members, plans, attendance, payments, and settings
- Data survives page reloads; no server setup needed

---

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
├── components/           # Shared UI (layout, dialogs, stats, icons)
├── features/             # Feature pages (dashboard, members, etc.)
├── i18n/                 # English & Persian translation files
├── services/             # localStorage persistence service
├── store/                # Zustand stores
├── theme/                # MUI theme, Emotion cache, providers
├── types/                # Shared TypeScript types
└── utils/                # Dates, validation, defaults, helpers
```

### Main Routes

| Path | Description |
| --- | --- |
| `/` | Dashboard |
| `/members` | Members management |
| `/memberships` | Membership plans |
| `/attendance` | Check-in / check-out |
| `/payments` | Payments & revenue |
| `/reports` | Business reports |

---

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Scripts

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Usage Tips

1. Start by reviewing or creating **membership plans**.
2. Add **members** and assign a plan (or use Assign Plan from Memberships).
3. Use **Attendance** daily for check-in / check-out.
4. Record **payments** as members renew or pay.
5. Open **Reports** and **Dashboard** for status and revenue overview.
6. Switch language or theme anytime from the top navbar; preferences are saved.

---

## Notes

- This is a **front-end only** application. Data lives in the browser (`localStorage` key: `gym-management-data`).
- Clearing site data or using another browser/device will not show the same records.
- Ideal for demos, local gym tooling, and learning a modern React/Next.js stack.

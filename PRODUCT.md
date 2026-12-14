# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary users: Individual creators, developers, and everyday web visitors who want to turn long URLs into clean, memorable short links and track click counts without clutter.
- Inferred from brief: Visitors can shorten links anonymously on the spot; registered users get custom slugs and a personal link dashboard.

## Product Purpose

Provide a fast, reliable URL shortener with instant anonymous link creation, optional custom aliases for signed-in users, and a straightforward dashboard to manage created links and monitor click counts.

## Positioning

A focused, distraction-free URL shortening tool built on a modular Express + MongoDB backend and React frontend—no marketing bloat, fake metrics, or cluttered controls.

## Operating Context

- Desktop and mobile browsers (`http://localhost:5173` in local dev, backed by Express API on `http://localhost:3000`).
- Core flows:
  1. Home (`/`): Paste long URL -> optional custom slug (when logged in) -> shorten -> one-click copy.
  2. Auth (`/auth`): Toggle between Login and Register using HTTP-only JWT cookie sessions.
  3. Dashboard (`/dashboard`): View all user-created short links, original URLs, click counts, and one-click copy.

## Capabilities and Constraints

- Confirmed functionality:
  - Anonymous URL shortening via `POST /api/create` (`nanoid` 7-char default).
  - Authenticated custom slug creation (`409 ConflictError` on duplicates).
  - Session persistence via HTTP-only `accessToken` cookie (`/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`).
  - User URL list with click counter (`GET /api/user/urls`, `GET /:id` redirect increments `clicks`).
- Constraints:
  - Existing React logic (`AuthContext.jsx`, `api/*.js`, `axiosInstance.js`, route structure) must stay intact and working.
  - No git commits or pushes without user approval.

## Brand Commitments

- User-stated UI constraints:
  - Clean, beautiful craftsmanship without AI slop.
  - Strictly avoid pill-shaped buttons, decorative dead tags/badges, and glowing status dots.

## Evidence on Hand

- Implemented backend APIs in `backend/` and functional React pages (`HomePage.jsx`, `AuthPage.jsx`, `DashboardPage.jsx`, `App.jsx`) in `frontend/`.
- No synthetic testimonials, pricing tiers, or invented analytics charts.

## Product Principles

- Utility-first clarity: The primary URL input and action are immediately usable within seconds.
- Honest states: Real loading, empty, error, and copied states with zero fabricated metrics.
- Restraint over ornament: Every badge, border, and control earns its place functionally.

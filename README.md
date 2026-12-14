# Shortlink — Full-Stack URL Shortener

I built **Shortlink**, a full-stack URL shortener designed and **hand-coded from scratch** with a production-grade modular architecture. Every layer—from custom error classes, async wrappers, DAOs, and JWT cookie authentication to the React state management and API client—was written deliberately by hand without relying on copy-pasted AI boilerplate.

---

## What I Built

- **Instant URL Shortening:** Generates compact 7-character short codes using `nanoid` for any visitor (`POST /api/create`).
- **Custom Aliases:** Authenticated users can define their own custom slugs, with MongoDB unique-index collision handling (`409 ConflictError`).
- **Redirection & Click Tracking:** Resolves short codes via `GET /:id` and atomically increments `clicks` using Mongoose `findOneAndUpdate`.
- **JWT + HTTP-Only Cookie Auth:** Secure registration, login, logout, and session persistence (`/api/auth/register`, `/login`, `/logout`, `/me`) with `bcrypt` password hashing.
- **Role-Aware Auth Middlewares:**
  - `authMiddleware` guards protected routes (`/api/auth/me`, `/api/user/urls`) and rejects missing/expired tokens with `401`.
  - `attachUser` optionally attaches `req.user` on link creation so logged-in users own their links while anonymous visitors can still shorten URLs seamlessly.
- **Personal Links Dashboard:** Displays all links created by the signed-in user, destination URLs, total/per-link click counts, and one-click clipboard copy.
- **Centralized Error Handling:** Custom `AppError` hierarchy (`BadRequestError`, `UnauthorizedError`, `NotFoundError`, `ConflictError`), `wrapAsync` wrapper, and a global Express error middleware returning consistent JSON responses.

---

## Production-Grade Modular Architecture

Instead of cramming database queries and business logic into route files, I separated both ends into clean, single-responsibility layers:

### Backend (`backend/src/`)
```text
Routes  ──▶  Middleware  ──▶  Controller  ──▶  Service  ──▶  DAO  ──▶  Model (MongoDB)
                                  │
                                  ▼
                    wrapAsync + Global errorHandler
```

- **`routes/`** — Maps HTTP endpoints to middlewares and controllers (`short_url.route.js`, `auth.routes.js`, `user.routes.js`).
- **`middleware/`** — Token extraction, JWT verification, and user attachment (`auth.middleware.js`).
- **`contoller/`** — Request validation, cookie management, and HTTP responses wrapped in `wrapAsync`.
- **`services/`** — Core business rules (`auth.service.js`, `short_url.service.js`), keeping controllers thin.
- **`dao/`** — Dedicated Data Access Objects (`user.dao.js`, `short_url.js`) isolating all Mongoose queries and MongoDB duplicate-key (`11000`) error translation.
- **`models/`** — Mongoose schemas (`user.model.js`, `short_url.model.js`) with a `pre("save")` `bcrypt` hashing hook, `select: false` on passwords, and `comparePassword` instance method.
- **`utils/`** — `errorHandler.js`, `tryCatchWrapper.js`, and `helper.js` (JWT `signToken`/`verifyToken`, `generateNanoid`).

### Frontend (`frontend/src/`)
- **`utils/axiosInstance.js`** — Central Axios client (`withCredentials: true`) with a response interceptor that unwraps backend error messages cleanly.
- **`api/`** — Dedicated API modules (`shortUrl.api.js`, `user.api.js`) decoupling network calls from UI components.
- **`context/AuthContext.jsx`** — Global `AuthProvider` and `useAuth` hook verifying session state on load via `/api/auth/me`.
- **`pages/` & `App.jsx`** — `HomePage.jsx`, `AuthPage.jsx`, and `DashboardPage.jsx` wired with `react-router-dom` route guards (`<Navigate />`).

---

## Request & Architecture Flowchart

```mermaid
flowchart TD
    Client["React Client (localhost:5173)"] -->|Axios withCredentials: true| Router["Express App & Routes"]

    Router -->|"POST /api/create"| AttachUser["attachUser Middleware (Optional)"]
    Router -->|"GET /api/auth/me & /api/user/urls"| AuthGuard["authMiddleware (401 if invalid)"]
    Router -->|"GET /:id"| RedirectCtrl["redirectFromShortUrl"]

    AttachUser --> ShortCtrl["short_url.controller (wrapAsync)"]
    AuthGuard --> UserCtrl["auth / user Controller (wrapAsync)"]

    ShortCtrl --> Service["Service Layer (nanoid / slug / auth)"]
    UserCtrl --> Service
    RedirectCtrl --> DAO["DAO Layer (Mongoose Queries)"]
    Service --> DAO

    DAO --> DB[("MongoDB")]
    DAO -->|"Duplicate Key 11000 / Missing Doc"| ErrClass["Custom AppError (400 / 401 / 404 / 409)"]
    ErrClass --> GlobalErr["Global errorHandler Middleware"]
    GlobalErr -->|"JSON { success: false, message }"| Client
```

---

## Design Philosophy

I designed the interface around a **utilitarian workbench aesthetic**—built for speed, scanability, and zero visual noise:

- **Committed Surface Palette:** Warm paper ground (`#F4F2EC`), crisp ivory panels (`#FCFBF8`), an inked slate navigation rail (`#16191D`), and high-contrast signal cobalt (`#1E40AF`) reserved strictly for primary actions and active links.
- **Typography & Data Precision:** `Figtree` for crisp UI hierarchy paired with `JetBrains Mono` for short URLs, alias prefixes, and `tabular-nums` click counters so metrics align cleanly down columns.
- **Intentional Restraint:** Sharp rectangular controls (`4px`–`6px` radius), hairline `1px` borders (`#DCD7CB`), responsive ledger-style table rows on mobile, and strictly no pill-shaped button bloat, decorative dead tags, or glowing status dots.

---

## Skills & Tech Stack Used

| Area | Technologies & Practices |
| :--- | :--- |
| **Backend & APIs** | Node.js, Express 5, REST API design, Layered MVC + Service/DAO architecture |
| **Database** | MongoDB, Mongoose 9, Indexing (`unique: true`), Atomic updates (`$inc`), MongoDB Compass |
| **Auth & Security** | JWT (`jsonwebtoken`), `bcrypt` password hashing, HTTP-only cookies, `cookie-parser`, CORS with credentials |
| **Frontend** | React 19, Vite, React Router (`react-router-dom`), Context API, Axios Interceptors, Custom CSS Design Tokens |
| **Testing & Workflow** | End-to-end API testing with Postman, Modular Git commit discipline |

---

## API Overview

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/create` | Public (links user if signed in) | Create random or custom short URL |
| `GET` | `/:id` | Public | Redirect to original URL and increment clicks |
| `POST` | `/api/auth/register` | Public | Register user and set `accessToken` cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user and set `accessToken` cookie |
| `POST` | `/api/auth/logout` | Public | Clear `accessToken` cookie |
| `GET` | `/api/auth/me` | Protected | Fetch currently authenticated user |
| `GET` | `/api/user/urls` | Protected | List all short URLs created by the user |

---

## Local Setup

1. **Backend (`backend/.env`):**
   ```env
   MONGO_URI=your_mongodb_connection_string
   APP_URL=http://localhost:3000/
   JWT_SECRET=your_random_secret_key
   JWT_EXPIRES_IN=1h
   FRONTEND_URL=http://localhost:5173
   ```
   Run the backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

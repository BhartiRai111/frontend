# StoreMS — General Store Management System (Frontend)

Refactored from a single-file `App.tsx` (Figma AI export) into a production-ready,
modular React + TypeScript architecture. **The UI is pixel-identical to the
original** — every color, spacing value, icon path, and animation was carried
over verbatim; only the code organization changed.

## Stack

- React 18 + TypeScript
- Vite
- React Router v6 (routing, protected routes)
- Axios (API layer, JWT-ready)
- Tailwind v4 (only used for the `@import 'tailwindcss'` reset already present
  in `index.css` — all component styling still uses the original inline
  `style={{}}` objects, unchanged)

## Folder structure

```
src/
├── assets/          # theme (colors/card style), icon path data, mock dashboard data
├── api/             # axios instance with JWT interceptor
├── services/        # authService.ts (login/register/logout — backend not wired yet)
├── hooks/           # useAuth.ts
├── context/         # AuthContext.tsx (token/user state, localStorage-backed)
├── layouts/         # DashboardLayout.tsx (Sidebar + Navbar + <Outlet/>)
├── routes/          # AppRoutes.tsx, ProtectedRoute.tsx
├── components/
│   ├── common/      # Icon, LogoBrand, StoreIllustration, StatusBadge
│   ├── dashboard/   # Sidebar, Navbar, SearchBar, UserProfile, ModuleCard,
│   │                # StatisticsCard, ActivityTable, QuickActions
│   ├── auth/        # reserved for future auth-specific components
│   └── ui/          # Button, Input, Card — generic reusable primitives
├── pages/
│   ├── auth/        # LoginPage, RegisterPage
│   ├── dashboard/   # DashboardPage
│   ├── purchase/ sales/ account/ master/ utility/  # placeholder module pages
├── App.tsx          # BrowserRouter + AuthProvider + AppRoutes
└── main.tsx
```

## Authentication

- `services/authService.ts` calls `POST /auth/login` and `POST /auth/register`
  through the shared `api/apiClient.ts` axios instance. **These backend
  endpoints are not implemented yet** — the service layer is prepared so a
  real API can be plugged in by just setting `VITE_API_BASE_URL` (see
  `.env.example`).
- JWT is persisted to `localStorage` under the `token` key and attached to
  every request via an axios request interceptor. A 401 response interceptor
  clears the stale token automatically.
- `context/AuthContext.tsx` + `hooks/useAuth.ts` expose `isAuthenticated`,
  `user`, `setSession()`, and `logout()` to the rest of the app.
- `routes/ProtectedRoute.tsx` redirects unauthenticated users to `/login` for
  every route under `DashboardLayout`.

## Getting started

```bash
npm install
cp .env.example .env   # point at your backend once it exists
npm run dev
```

## Notes

- The original file also contained placeholder/mock dashboard data (modules,
  stat cards, recent activity, quick actions) — that data now lives in
  `src/assets/dashboardData.ts` and is consumed by the dashboard components.
  Swap it for a real `services/dashboardService.ts` API call when the backend
  is ready.
- `Purchase`, `Sales`, `Account`, `Master`, and `Utility` pages are scaffolded
  as simple placeholders (they didn't exist in the original single-screen
  UI) so routing/navigation works end-to-end; build out their real UI inside
  `src/pages/<module>/`.

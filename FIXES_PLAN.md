# Fix Plan — Budget App (branch: feature/complete-requirements)

Based on the technical design compliance review, the following issues need to be resolved.
Each fix will be committed individually before moving to the next.

---

## Fix #1 — Server TypeScript Compilation Errors
**Status:** ✅ DONE  
**Commit:** `9397386`

The server fails `tsc` with multiple errors due to strict TypeScript settings:

- `verbatimModuleSyntax` requires `import type` for type-only imports (`Request`, `Response`, `NextFunction`, `AuthRequest`)
- `exactOptionalPropertyTypes` conflicts with optional fields passed to Prisma (need `?? null` instead of `undefined`)
- Zod v4 changed `error.errors` → `error.issues`

**Files to fix:**
- `server/src/middleware/auth.ts`
- `server/src/controllers/authController.ts`
- `server/src/controllers/accountController.ts`
- `server/src/controllers/transactionController.ts`

---

## Fix #2 — Missing `Category` Entity in Database Schema
**Status:** ✅ DONE  
**Commit:** `9529307`

The technical design specifies a `Category` model with `id`, `name`, and `type` (INCOME/EXPENSE enum).
Currently `category` is just a plain `String?` field on `Transaction`.

**Tasks:**
- Add `Category` model to `prisma/schema.prisma`
- Add `categoryId` FK on `Transaction` (keep `category` string as optional fallback or remove it)
- Create and run a new Prisma migration

---

## Fix #3 — Dashboard API Endpoint at Wrong Path
**Status:** ✅ DONE  
**Commit:** `a47cfbe`

The spec requires `GET /api/reports/dashboard`.  
Currently it lives at `GET /api/transactions/stats/dashboard`.

**Tasks:**
- Create `server/src/routes/reports.ts`
- Move `getDashboardStats` controller to the correct path
- Register the new route in `server/src/index.ts`

---

## Fix #4 — JWT Should Use HttpOnly Cookies
**Status:** ✅ DONE  
**Commit:** `35c7a52`

The spec says: *"JWT with HttpOnly cookies"*.  
Currently the token is returned in the JSON response body and must be stored client-side (localStorage/memory), which is less secure.

**Tasks:**
- Update `authController.ts` to set the JWT as an HttpOnly cookie on login/register
- Update `middleware/auth.ts` to read the token from `req.cookies` (with `cookie-parser`)
- Install `cookie-parser` and `@types/cookie-parser`
- Update the frontend `axios.ts` to use `withCredentials: true` (already set)

---

## Fix #5 — Implement Charts on the Dashboard (Visualization Requirements)
**Status:** ✅ DONE  
**Commit:** `91f4c42`

The spec requires three charts using Recharts:
1. **Monthly Spending Trend** — Bar chart (expenses per day/week)
2. **Income vs Outcome** — Stacked Bar or Line chart
3. **Budget Allocation** — Pie/Donut chart by category

Currently the Dashboard shows only hardcoded static numbers and placeholder text.

**Tasks:**
- Wire up the dashboard to `GET /api/reports/dashboard` (real data)
- Implement the three Recharts charts
- Add authentication state (login/register pages) so the app is actually usable

---

## Fix #6 — Authentication UI (Login / Register Pages)
**Status:** ✅ DONE  
**Commit:** `91f4c42`

There is no login or register page. The app renders the dashboard directly with no auth flow.

**Tasks:**
- Create `client/src/pages/Login.tsx`
- Create `client/src/pages/Register.tsx`
- Add auth context/store to manage JWT token state
- Protect routes — redirect to login if not authenticated
- Hook up logout button in `Layout.tsx`

---

## Summary

| # | Fix | Priority |
|---|-----|----------|
| 1 | Server TS compilation errors | 🔴 Critical |
| 2 | Missing Category entity | 🟠 High |
| 3 | Dashboard API at wrong path | 🟠 High |
| 4 | JWT HttpOnly cookies | 🟡 Medium |
| 5 | Implement charts | 🟡 Medium |
| 6 | Auth UI (Login/Register) | 🟡 Medium |

# PRD: Account Information & Profile Settings (`/account`)

**Feature:** Account Information & Profile Management
**Phase:** Phase 8 — Account Information & Profile Settings
**Status:** Approved / Implementing
**Target Apps:** `apps/web` (Next.js 15), `apps/api` (NestJS 10)

---

## 1. Overview & Problem Statement

Learners currently register with basic fields (`firstName`, `lastName`, `email`, `password`) and can view their Passport/Dashboard, but **have no dedicated UI to view or modify their account information**, learning goals, English level, app preferences, or password after registration.

While the backend already provides `GET/PUT /api/v1/users/me` and `GET/PUT /api/v1/users/settings`, there is:
- No `/account` page in `apps/web`.
- No authenticated `POST /api/v1/auth/change-password` endpoint in `apps/api`.
- No automatic `localStorage` (`user_session`) synchronization when profile fields change.

---

## 2. Goals & Non-Goals

### Goals
1. **Profile Management:** Allow signed-in users to edit `firstName`, `lastName`, `avatarUrl` (preset explorer avatars or custom URL), `birthDate`, `country`, `nativeLanguage`, `englishLevel`, and `learningGoal`.
2. **Preferences Management:** Allow users to update `preferredLanguage`, `timezone`, `notificationEnabled`, and `darkMode`.
3. **Account Security:** Allow email/password users to change their password (`POST /api/v1/auth/change-password`) with current-password verification.
4. **Immediate UI Sync:** Sync updated profile data into `authStorage` (`user_session`) so `SiteHeader` and `Dashboard` reflect changes immediately without re-login.
5. **Discoverable Navigation:** Connect `/account` from `SiteHeader` (user avatar button) and `/passport`.

### Non-Goals
- Email address change / re-verification flow (deferred).
- Self-service account deletion / GDPR export (deferred).
- Binary file upload to S3/R2 for avatars (preset avatars + URL input used for Phase 8).

---

## 3. User Stories

| ID | As a... | I want to... | So that... |
|---|---|---|---|
| US-8.1 | Learner | View and edit my name, country, native language, English level, learning goal, and avatar | My profile and AI personalization match my real level and goals |
| US-8.2 | Learner | Update my preferred language, timezone, and notification toggle | The app respects my schedule and notification preferences |
| US-8.3 | Learner | Change my password from Account Settings | I can keep my account secure without using Forgot Password |
| US-8.4 | Learner | See my email verification status, current plan, and sign out cleanly | I have full visibility and control over my session |

---

## 4. API Specification

### 4.1 Existing Endpoints Reused
- `GET /api/v1/users/me` — Returns `{ id, email, role, emailVerified, profile, settings, streak, subscriptions }`.
- `PUT /api/v1/users/me` — Updates `UserProfile` (`firstName`, `lastName`, `avatarUrl`, `birthDate`, `country`, `nativeLanguage`, `englishLevel`, `learningGoal`).
  - **Hardening:** Empty strings for optional `birthDate` or `avatarUrl` must be normalized/handled safely without throwing 500 or Prisma date-parse errors.
- `GET /api/v1/users/settings` — Returns `UserSettings`.
- `PUT /api/v1/users/settings` — Updates `UserSettings` (`preferredLanguage`, `notificationEnabled`, `darkMode`, `timezone`).

### 4.2 New Endpoint: Change Password
- **Route:** `POST /api/v1/auth/change-password`
- **Auth:** `JwtAuthGuard` required (`Authorization: Bearer <accessToken>`)
- **Request Body (`ChangePasswordDto`):**
  - `currentPassword`: `string` (`@IsString()`, `@IsNotEmpty()`)
  - `newPassword`: `string` (`@IsString()`, `@MinLength(8)`)
- **Behavior:**
  1. Look up user by `user.sub`.
  2. If user has no `passwordHash` (OAuth-only account), throw `BadRequestException`.
  3. Verify `currentPassword` using `comparePassword`. If invalid, throw `UnauthorizedException('Current password is incorrect')`.
  4. Reject if `newPassword === currentPassword` with `BadRequestException`.
  5. Hash `newPassword` using `hashPassword` and update `user.passwordHash`.
  6. Return `{ message: 'Password updated successfully' }`.

---

## 5. Frontend Design & UX (`apps/web`)

- **Route:** `/account` (`apps/web/src/app/account/layout.tsx` + `page.tsx`), wrapped in `AppShell`.
- **Visual Language:** EduCulture World / DSWM Studio (`card-cloud`, `btn-primary`, `btn-secondary`, `badge`, `Icon`).
- **Auth Guard:** If `authStorage.getAccessToken()` is missing, redirect to `/login`.
- **Sections:**
  1. **Header & Account Overview Card:** Avatar preview, full name, email, verified/unverified badge, active plan badge, and **Sign out** button.
  2. **Profile Information Form:** `firstName`, `lastName`, preset avatar picker + `avatarUrl`, `birthDate`, `country`, `nativeLanguage`, `englishLevel` (`EnglishLevel` enum), `learningGoal` (`LearningGoal` enum).
  3. **Preferences Form:** `preferredLanguage`, `timezone`, `notificationEnabled`, `darkMode`.
  4. **Security (Change Password) Form:** `currentPassword`, `newPassword`, `confirmPassword` with client-side match check and inline feedback banners.
- **Navigation Updates:**
  - `SiteHeader`: Logged-in avatar button links to `/account` (`aria-label="Account settings"`).
  - `Passport` (`/passport`): Add a secondary "Edit profile & settings" link to `/account`.

---

## 6. Acceptance Criteria

1. Signed-in user can open `/account`, edit profile fields, save, reload the page, and see persisted values.
2. Updating `firstName` updates the avatar initial in `SiteHeader` immediately.
3. Signed-in user can update preferences and see them persist across reload.
4. Signed-in user can change password, then log in using the new password; wrong current password returns `401` with a clear error message.
5. `pnpm typecheck`, `pnpm lint`, and `pnpm build` succeed with zero errors.

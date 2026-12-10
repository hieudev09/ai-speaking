# Phase 8: Account Information & Profile Settings — Context

**Status:** Ready for Execution
**Domain:** User Account Management (Profile Editing, Learning Preferences, Password Change, Session Sync) in `apps/api` and `apps/web`.

## Phase Boundary

Deliverables for Phase 8:
1. **Backend Account Security & Profile Hardening (`apps/api`)**:
   - `ChangePasswordDto` (`currentPassword`, `newPassword`) with `class-validator` (`MinLength(8)`).
   - `POST /api/v1/auth/change-password` (authenticated via `JwtAuthGuard`) — verifies `currentPassword` against `user.passwordHash` (rejects OAuth-only accounts without password or mismatched password with `UnauthorizedException` / `BadRequestException`), hashes `newPassword`, and updates `users.passwordHash`.
   - `UpdateProfileDto` validation polish (ensure optional empty strings or valid `avatarUrl` / `birthDate` don't cause 500 errors).
2. **Frontend Users & Account Client (`apps/web/src/lib/`)**:
   - `apps/web/src/lib/users.ts`: Typed client functions `getMe()`, `updateProfile(payload)`, `getSettings()`, `updateSettings(payload)`, `changePassword(payload)`.
   - `apps/web/src/lib/auth.ts`: Add `authStorage.setUser(user)` helper to sync `user_session` in `localStorage` after profile updates.
3. **Account Settings UI (`apps/web/src/app/account/`)**:
   - `apps/web/src/app/account/layout.tsx` using `AppShell`.
   - `apps/web/src/app/account/page.tsx` styled with the EduCulture World / DSWM Studio design system (`card-cloud`, `btn`, `badge`, `Icon`):
     - **Profile Information**: Edit `firstName`, `lastName`, `avatarUrl` (preset explorer avatars + URL), `birthDate`, `country`, `nativeLanguage`, `englishLevel`, `learningGoal`.
     - **App Preferences**: Edit `preferredLanguage`, `timezone`, `notificationEnabled`, `darkMode`.
     - **Security**: Change password (`currentPassword`, `newPassword`, `confirmPassword`).
     - **Account Overview & Sign Out**: Display email, email verification status, active subscription badge, and sign-out action.
4. **Navigation Integration (`apps/web/src/components/`)**:
   - Link `/account` from `SiteHeader` (avatar / account action) and `/passport` / `/dashboard` so users can reach account settings in one click.

## Locked Decisions & Constraints
- Reuse existing `GET/PUT /api/v1/users/me` and `GET/PUT /api/v1/users/settings` endpoints instead of duplicating CRUD routes.
- Follow EduCulture World / DSWM Studio UI tokens (`globals.css`, `AppShell`, `Icon`) — no new UI libraries.
- Protect `/account` on the client: redirect unauthenticated visitors to `/login` if no access token is present.

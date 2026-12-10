# Phase 8: Account Information & Profile Settings — Execution Plan

**Phase:** 8 — Account Information & Profile Settings
**Status:** DONE

---

## Tasks Breakdown

### Wave 1: Backend Auth & Profile Endpoints (`apps/api`)
- **Task 8.1.1**: Add `ChangePasswordDto` in `apps/api/src/modules/auth/dto/` (`currentPassword`, `newPassword` with `@IsString()`, `@MinLength(8)`).
- **Task 8.1.2**: Implement `changePassword(userId, dto)` in `apps/api/src/modules/auth/auth.service.ts` (verify current password via `comparePassword`, hash new password via `hashPassword`, update `user.passwordHash`, handle OAuth-only users gracefully).
- **Task 8.1.3**: Expose `POST /api/v1/auth/change-password` in `apps/api/src/modules/auth/auth.controller.ts` protected by `JwtAuthGuard` + `@CurrentUser()`.
- **Task 8.1.4**: Harden `UpdateProfileDto` & `UsersService.updateProfile` in `apps/api/src/modules/users/` (handle empty string `birthDate`/`avatarUrl` safely so partial updates never fail with 500).

### Wave 2: Frontend API Client & Session Sync (`apps/web/src/lib`)
- **Task 8.2.1**: Add `authStorage.setUser(user: UserSession)` in `apps/web/src/lib/auth.ts` so UI components (`SiteHeader`, `dashboard`) update immediately when profile fields change.
- **Task 8.2.2**: Create `apps/web/src/lib/users.ts` wrapping `GET /users/me`, `PUT /users/me`, `GET /users/settings`, `PUT /users/settings`, and `POST /auth/change-password` using `apiFetch`.

### Wave 3: Account Settings Page & Navigation (`apps/web`)
- **Task 8.3.1**: Create `apps/web/src/app/account/layout.tsx` wrapping children in `AppShell`.
- **Task 8.3.2**: Create `apps/web/src/app/account/page.tsx` with 3 sections (Profile Information form, Preferences & Notifications form, Change Password form) plus Account Summary & Sign Out button, with loading/saving/error/success states.
- **Task 8.3.3**: Update `apps/web/src/components/SiteHeader.tsx` (and add a quick link in `apps/web/src/app/passport/page.tsx`) so logged-in users can navigate directly to `/account`.
- **Task 8.3.4**: Add an Account dropdown menu on the avatar button in `apps/web/src/components/SiteHeader.tsx` with **My Profile** (`/account`) and **Logout** (`POST /auth/logout` + `authStorage.clear()` + redirect `/login`).

### Wave 4: Verification & Testing
- **Task 8.4.1**: Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` across the monorepo.
- **Task 8.4.2**: Verify end-to-end flow against local API + DB: load `/account`, update profile (`firstName`, `lastName`, `englishLevel`, `learningGoal`), update settings, change password, and confirm persistence across reload.

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { EnglishLevel, LearningGoal } from '@ai-platform/types';
import { authStorage } from '@/lib/auth';
import {
  changePassword,
  getMe,
  logoutSession,
  updateProfile,
  updateSettings,
  type UserMeResponse,
} from '@/lib/users';
import { Icon } from '@/components/Icon';

const PRESET_AVATARS = [
  { label: 'Explorer', url: '/assets/educulture/hero-explorer.jpg' },
  { label: 'Lanterns', url: '/assets/educulture/story-lanterns.jpg' },
  { label: 'Origami', url: '/assets/educulture/activity-origami.jpg' },
  { label: 'Nordic', url: '/assets/educulture/activity-nordic.jpg' },
  { label: 'Nile', url: '/assets/educulture/activity-nile.jpg' },
];

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'es', label: 'Español' },
];

const TIMEZONES = [
  'UTC',
  'Asia/Ho_Chi_Minh',
  'Asia/Tokyo',
  'Asia/Seoul',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
];

function formatDateInput(value?: string | null): string {
  if (!value) return '';
  return value.slice(0, 10);
}

export default function AccountPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserMeResponse | null>(null);
  const [loadError, setLoadError] = useState('');

  // Profile form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [country, setCountry] = useState('');
  const [nativeLanguage, setNativeLanguage] = useState('');
  const [englishLevel, setEnglishLevel] = useState<EnglishLevel | ''>('');
  const [learningGoal, setLearningGoal] = useState<LearningGoal | ''>('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Settings form state
  const [preferredLanguage, setPreferredLanguage] = useState('en');
  const [timezone, setTimezone] = useState('UTC');
  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    const token = authStorage.getAccessToken();
    if (!token) {
      router.replace('/login');
      return;
    }

    getMe()
      .then((me) => {
        setUser(me);
        setFirstName(me.profile?.firstName ?? '');
        setLastName(me.profile?.lastName ?? '');
        setAvatarUrl(me.profile?.avatarUrl ?? '');
        setBirthDate(formatDateInput(me.profile?.birthDate));
        setCountry(me.profile?.country ?? '');
        setNativeLanguage(me.profile?.nativeLanguage ?? '');
        setEnglishLevel(me.profile?.englishLevel ?? '');
        setLearningGoal(me.profile?.learningGoal ?? '');

        setPreferredLanguage(me.settings?.preferredLanguage ?? 'en');
        setTimezone(me.settings?.timezone ?? 'UTC');
        setNotificationEnabled(me.settings?.notificationEnabled ?? true);
        setDarkMode(me.settings?.darkMode ?? false);
      })
      .catch((err: any) => {
        setLoadError(err?.message || 'Could not load account details.');
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const updated = await updateProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        avatarUrl: avatarUrl.trim(),
        birthDate: birthDate.trim(),
        country: country.trim(),
        nativeLanguage: nativeLanguage.trim(),
        englishLevel: englishLevel || undefined,
        learningGoal: learningGoal || undefined,
      });

      const currentSession = authStorage.getUser();
      if (user) {
        authStorage.setUser({
          id: user.id,
          email: user.email,
          role: user.role,
          emailVerified: user.emailVerified,
          profile: {
            ...currentSession?.profile,
            ...updated,
          },
        });
      }
      setUser((prev) => (prev ? { ...prev, profile: updated } : prev));
      setProfileMsg({ type: 'ok', text: 'Profile updated successfully.' });
    } catch (err: any) {
      setProfileMsg({ type: 'err', text: err?.message || 'Failed to update profile.' });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsMsg(null);
    try {
      const updated = await updateSettings({
        preferredLanguage,
        timezone,
        notificationEnabled,
        darkMode,
      });
      setUser((prev) => (prev ? { ...prev, settings: updated } : prev));
      setSettingsMsg({ type: 'ok', text: 'Preferences saved.' });
    } catch (err: any) {
      setSettingsMsg({ type: 'err', text: err?.message || 'Failed to save preferences.' });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg(null);

    if (newPassword.length < 8) {
      setPasswordMsg({ type: 'err', text: 'New password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: 'err', text: 'New password and confirmation do not match.' });
      return;
    }

    setSavingPassword(true);
    try {
      const res = await changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordMsg({ type: 'ok', text: res.message || 'Password updated successfully.' });
    } catch (err: any) {
      setPasswordMsg({ type: 'err', text: err?.message || 'Failed to update password.' });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleSignOut = async () => {
    await logoutSession();
    router.push('/login');
  };

  if (loading) {
    return (
      <main className="container-page py-8 sm:py-12">
        <div className="card-cloud p-8 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
          <p className="mt-4 font-bold text-ink-soft">Loading your account...</p>
        </div>
      </main>
    );
  }

  if (loadError || !user) {
    return (
      <main className="container-page py-8 sm:py-12">
        <div className="card-cloud p-8 text-center">
          <p className="font-bold text-coral-deep">{loadError || 'Unable to load account.'}</p>
          <div className="mt-4 flex justify-center gap-3">
            <Link href="/login" className="btn btn-primary btn-sm">
              Sign in again
            </Link>
            <Link href="/dashboard" className="btn btn-soft btn-sm">
              Back to Explore
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const displayName = [firstName, lastName].filter(Boolean).join(' ') || user.email;
  const activePlan = user.subscriptions?.[0]?.plan?.name || 'Free Explorer';
  const initialLetter = (firstName || user.email).charAt(0).toUpperCase();

  return (
    <main className="container-page py-6 sm:py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="badge badge-sky">
            <Icon name="user" size={12} /> Account Settings
          </span>
          <h1 className="text-headline mt-2 text-ink">Manage your account</h1>
          <p className="mt-1 font-medium text-ink-soft">
            Update your explorer profile, learning preferences, and password.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/passport" className="btn btn-soft btn-sm">
            <Icon name="passport" size={16} /> My Passport
          </Link>
          <button type="button" onClick={handleSignOut} className="btn btn-ghost btn-sm text-coral-deep">
            Sign out
          </button>
        </div>
      </header>

      {/* Account Summary Card */}
      <section className="card-cloud mt-6 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={displayName}
              className="h-16 w-16 rounded-full border-2 border-line object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl font-extrabold text-white shadow-[0_3px_0_var(--color-brand-deep)]">
              {initialLetter}
            </div>
          )}
          <div>
            <h2 className="text-lg font-extrabold text-ink">{displayName}</h2>
            <p className="text-sm font-medium text-ink-soft">{user.email}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className={`badge ${user.emailVerified ? 'badge-mint' : 'badge-sun'}`}>
                {user.emailVerified ? 'Email verified' : 'Email unverified'}
              </span>
              <span className="badge badge-sky">{activePlan}</span>
            </div>
          </div>
        </div>
        <Link href="/pricing" className="btn btn-soft btn-sm">
          <Icon name="sparkles" size={16} /> Manage plan
        </Link>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Profile Information Form */}
        <section className="card-cloud p-5 sm:p-7 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Icon name="user" size={20} className="text-brand" />
            <h2 className="text-lg font-extrabold text-ink">Profile Information</h2>
          </div>
          <p className="mt-1 text-sm font-medium text-ink-soft">
            Personalize your name, avatar, and English learning goals.
          </p>

          {profileMsg && (
            <div
              className={`mt-4 rounded-2xl border px-4 py-3 text-sm font-bold ${
                profileMsg.type === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-red-200 bg-red-50 text-red-600'
              }`}
            >
              {profileMsg.text}
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="input-kid"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="input-kid"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-ink">Explorer Avatar</label>
              <div className="flex flex-wrap gap-2">
                {PRESET_AVATARS.map((preset) => {
                  const selected = avatarUrl === preset.url;
                  return (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setAvatarUrl(preset.url)}
                      className={`flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-colors ${
                        selected
                          ? 'border-brand bg-sky-soft text-brand'
                          : 'border-line bg-white text-ink-soft hover:border-brand/50'
                      }`}
                    >
                      <img src={preset.url} alt={preset.label} className="h-6 w-6 rounded-full object-cover" />
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="Or paste an avatar image URL"
                className="input-kid mt-2"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Birth Date</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="input-kid"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. Vietnam"
                  className="input-kid"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Native Language</label>
                <input
                  type="text"
                  value={nativeLanguage}
                  onChange={(e) => setNativeLanguage(e.target.value)}
                  placeholder="e.g. Vietnamese"
                  className="input-kid"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">English Level</label>
                <select
                  value={englishLevel}
                  onChange={(e) => setEnglishLevel(e.target.value as EnglishLevel | '')}
                  className="input-kid"
                >
                  <option value="">Select level</option>
                  {Object.values(EnglishLevel).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Learning Goal</label>
                <select
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value as LearningGoal | '')}
                  className="input-kid"
                >
                  <option value="">Select goal</option>
                  {Object.values(LearningGoal).map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button type="submit" disabled={savingProfile} className="btn btn-primary btn-md">
                {savingProfile ? 'Saving...' : 'Save profile'}
              </button>
            </div>
          </form>
        </section>

        {/* Right column: Preferences + Security */}
        <div className="space-y-6">
          {/* Preferences Form */}
          <section className="card-cloud p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Icon name="globe" size={20} className="text-brand" />
              <h2 className="text-lg font-extrabold text-ink">Preferences</h2>
            </div>

            {settingsMsg && (
              <div
                className={`mt-4 rounded-2xl border px-4 py-3 text-sm font-bold ${
                  settingsMsg.type === 'ok'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-red-200 bg-red-50 text-red-600'
                }`}
              >
                {settingsMsg.text}
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Preferred Language</label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="input-kid"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Timezone</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="input-kid"
                >
                  {TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-line bg-ice px-4 py-3">
                <span className="text-sm font-bold text-ink">Study reminders</span>
                <input
                  type="checkbox"
                  checked={notificationEnabled}
                  onChange={(e) => setNotificationEnabled(e.target.checked)}
                  className="h-5 w-5 accent-brand"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-line bg-ice px-4 py-3">
                <span className="text-sm font-bold text-ink">Dark mode preference</span>
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={(e) => setDarkMode(e.target.checked)}
                  className="h-5 w-5 accent-brand"
                />
              </label>

              <button type="submit" disabled={savingSettings} className="btn btn-primary btn-md w-full">
                {savingSettings ? 'Saving...' : 'Save preferences'}
              </button>
            </form>
          </section>

          {/* Security / Change Password Form */}
          <section className="card-cloud p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Icon name="lock" size={20} className="text-brand" />
              <h2 className="text-lg font-extrabold text-ink">Change Password</h2>
            </div>

            {passwordMsg && (
              <div
                className={`mt-4 rounded-2xl border px-4 py-3 text-sm font-bold ${
                  passwordMsg.type === 'ok'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-red-200 bg-red-50 text-red-600'
                }`}
              >
                {passwordMsg.text}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-kid"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">New Password</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="input-kid"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-ink">Confirm New Password</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  className="input-kid"
                />
              </div>

              <button type="submit" disabled={savingPassword} className="btn btn-soft btn-md w-full">
                {savingPassword ? 'Updating...' : 'Update password'}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

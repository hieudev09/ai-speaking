import type { EnglishLevel, LearningGoal } from '@ai-platform/types';
import { apiRequest } from './api';
import { authStorage } from './auth';

export interface UserProfileData {
  id?: string;
  userId?: string;
  firstName?: string | null;
  lastName?: string | null;
  avatarUrl?: string | null;
  birthDate?: string | null;
  country?: string | null;
  nativeLanguage?: string | null;
  englishLevel?: EnglishLevel | null;
  learningGoal?: LearningGoal | null;
}

export interface UserSettingsData {
  id?: string;
  userId?: string;
  preferredLanguage: string;
  notificationEnabled: boolean;
  darkMode: boolean;
  timezone: string;
}

export interface UserMeResponse {
  id: string;
  email: string;
  role: string;
  emailVerified: boolean;
  profile?: UserProfileData | null;
  settings?: UserSettingsData | null;
  streak?: {
    currentStreak: number;
    longestStreak: number;
  } | null;
  subscriptions?: Array<{
    id: string;
    status: string;
    plan?: {
      name: string;
      slug?: string;
    } | null;
  }>;
}

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
  birthDate?: string;
  country?: string;
  nativeLanguage?: string;
  englishLevel?: EnglishLevel;
  learningGoal?: LearningGoal;
}

export interface UpdateSettingsPayload {
  preferredLanguage?: string;
  notificationEnabled?: boolean;
  darkMode?: boolean;
  timezone?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export async function getMe(): Promise<UserMeResponse> {
  return apiRequest<UserMeResponse>('/users/me');
}

export async function updateProfile(payload: UpdateProfilePayload): Promise<UserProfileData> {
  return apiRequest<UserProfileData>('/users/me', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function getSettings(): Promise<UserSettingsData> {
  return apiRequest<UserSettingsData>('/users/settings');
}

export async function updateSettings(payload: UpdateSettingsPayload): Promise<UserSettingsData> {
  return apiRequest<UserSettingsData>('/users/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function changePassword(payload: ChangePasswordPayload): Promise<{ success: boolean; message: string }> {
  return apiRequest<{ success: boolean; message: string }>('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function logoutSession(): Promise<void> {
  const refreshToken = authStorage.getRefreshToken();
  if (refreshToken) {
    await apiRequest('/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }).catch(() => {
      // Best-effort token revocation; always clear local session
    });
  }
  authStorage.clear();
}

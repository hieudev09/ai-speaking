import { apiRequest } from './api';
import { authStorage } from './auth';
import type { NotificationDto } from '@ai-platform/types';

const STORAGE_KEY = 'educulture_local_notifications';
const EVENT_NAME = 'educulture_notifications_changed';

export const DEFAULT_NOTIFICATIONS: NotificationDto[] = [
  {
    id: 'notif-welcome',
    userId: 'guest',
    title: 'Welcome to EduCulture World! 🎈',
    message: 'Explore world cultures, stories, songs, and gentle talking games designed for curious kids aged 2–7.',
    isRead: false,
    type: 'adventure',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'notif-quest',
    userId: 'guest',
    title: "Today's Cultural Quest 🐼",
    message: 'Say hello to Bao the Panda or Teacher Tilly today to earn your first Passport stamp!',
    isRead: false,
    type: 'streak',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'notif-safe-zone',
    userId: 'guest',
    title: 'Parent & Family Safe Zone 🛡️',
    message: '100% ad-free and COPPA-aligned. Check screen time limits and explore family learning settings.',
    isRead: false,
    type: 'achievement',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
];

function notifySubscribers() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  }
}

export function subscribeToNotifications(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener('storage', callback);
  };
}

export function getStoredLocalNotifications(): NotificationDto[] {
  if (typeof window === 'undefined') return DEFAULT_NOTIFICATIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_NOTIFICATIONS));
      return DEFAULT_NOTIFICATIONS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    // If empty or invalid, reseed with defaults
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_NOTIFICATIONS));
    return DEFAULT_NOTIFICATIONS;
  } catch {
    return DEFAULT_NOTIFICATIONS;
  }
}

export function saveStoredLocalNotifications(items: NotificationDto[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    notifySubscribers();
  } catch {
    // Ignore storage quota errors
  }
}

let serverReachable = true;
let lastServerCheck = 0;
const SERVER_RETRY_INTERVAL_MS = 60000; // retry backend after 1 min if failed

export function isNotificationServerReachable(): boolean {
  if (!serverReachable && Date.now() - lastServerCheck > SERVER_RETRY_INTERVAL_MS) {
    serverReachable = true;
  }
  return serverReachable;
}

export function resetNotificationServerReachable(): void {
  serverReachable = true;
  lastServerCheck = 0;
}

/**
 * Fetch all notifications for current user.
 * - If user is unauthenticated: returns local notifications.
 * - If user is authenticated: attempts API call.
 * - If API call fails or backend is offline: gracefully falls back to local notifications.
 */
export async function getNotifications(): Promise<NotificationDto[]> {
  const token = authStorage.getAccessToken();

  if (!token) {
    return getStoredLocalNotifications();
  }

  if (!isNotificationServerReachable()) {
    return getStoredLocalNotifications();
  }

  try {
    const data = await apiRequest<NotificationDto[]>('/notifications');
    serverReachable = true;
    return data;
  } catch (err: any) {
    serverReachable = false;
    lastServerCheck = Date.now();
    return getStoredLocalNotifications();
  }
}

/**
 * Get count of unread notifications.
 */
export async function getUnreadNotificationCount(): Promise<{ unreadCount: number }> {
  const token = authStorage.getAccessToken();

  if (!token || !isNotificationServerReachable()) {
    const list = getStoredLocalNotifications();
    return { unreadCount: list.filter((n) => !n.isRead).length };
  }

  try {
    const data = await apiRequest<{ unreadCount: number }>('/notifications/unread-count');
    serverReachable = true;
    return data;
  } catch (err: any) {
    serverReachable = false;
    lastServerCheck = Date.now();
    const list = getStoredLocalNotifications();
    return { unreadCount: list.filter((n) => !n.isRead).length };
  }
}

/**
 * Mark a single notification as read.
 * Optimistically updates local storage first, then attempts API sync if authenticated.
 */
export async function markNotificationAsRead(id: string): Promise<NotificationDto> {
  const token = authStorage.getAccessToken();

  // Optimistic local update
  const localList = getStoredLocalNotifications();
  let updatedLocal: NotificationDto | null = null;
  const nextList = localList.map((n) => {
    if (n.id === id) {
      updatedLocal = { ...n, isRead: true };
      return updatedLocal;
    }
    return n;
  });
  saveStoredLocalNotifications(nextList);

  if (!token || !isNotificationServerReachable()) {
    return updatedLocal || {
      id,
      userId: 'guest',
      title: '',
      message: '',
      isRead: true,
      type: null,
      createdAt: new Date().toISOString(),
    };
  }

  try {
    return await apiRequest<NotificationDto>(`/notifications/${id}/read`, {
      method: 'PATCH',
    });
  } catch {
    return updatedLocal || {
      id,
      userId: 'guest',
      title: '',
      message: '',
      isRead: true,
      type: null,
      createdAt: new Date().toISOString(),
    };
  }
}

/**
 * Mark all notifications as read.
 * Optimistically updates local storage first, then attempts API sync if authenticated.
 */
export async function markAllNotificationsAsRead(): Promise<{ updatedCount: number }> {
  const token = authStorage.getAccessToken();

  const localList = getStoredLocalNotifications();
  const unreadCount = localList.filter((n) => !n.isRead).length;
  const nextList = localList.map((n) => ({ ...n, isRead: true }));
  saveStoredLocalNotifications(nextList);

  if (!token || !isNotificationServerReachable()) {
    return { updatedCount: unreadCount };
  }

  try {
    return await apiRequest<{ updatedCount: number }>('/notifications/read-all', {
      method: 'PATCH',
    });
  } catch {
    return { updatedCount: unreadCount };
  }
}

/**
 * Helper to add a local notification (e.g., when a child earns a stamp, finishes a game, or levels up)
 */
export function addLocalNotification(title: string, message: string, type: string = 'adventure'): NotificationDto {
  const newNotif: NotificationDto = {
    id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    userId: authStorage.getUser()?.id || 'guest',
    title,
    message,
    isRead: false,
    type,
    createdAt: new Date().toISOString(),
  };

  const current = getStoredLocalNotifications();
  const updated = [newNotif, ...current.slice(0, 29)];
  saveStoredLocalNotifications(updated);
  return newNotif;
}

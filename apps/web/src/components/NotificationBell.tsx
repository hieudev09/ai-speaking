'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { NotificationDto } from '@ai-platform/types';
import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  subscribeToNotifications,
  isNotificationServerReachable,
} from '../lib/notifications';
import { authStorage } from '../lib/auth';
import { Icon, type IconName } from './Icon';

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationDto[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const refreshData = useCallback(async () => {
    try {
      const notifs = await getNotifications();
      setNotifications(notifs);
      setUnreadCount(notifs.filter((n) => !n.isRead).length);
    } catch {
      // Ignored
    }
  }, []);

  useEffect(() => {
    refreshData();

    // Subscribe to local notification updates (stamp earned, marked read, etc.)
    const unsubscribe = subscribeToNotifications(() => {
      refreshData();
    });

    // Only start polling interval if user is logged in AND server is reachable
    const token = authStorage.getAccessToken();
    let interval: NodeJS.Timeout | null = null;

    if (token && isNotificationServerReachable()) {
      interval = setInterval(() => {
        if (isNotificationServerReachable()) {
          refreshData();
        }
      }, 45000);
    }

    return () => {
      unsubscribe();
      if (interval) clearInterval(interval);
    };
  }, [refreshData]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAsRead = async (id: string) => {
    try {
      // Optimistic state update
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      await markNotificationAsRead(id);
    } catch (err) {
      console.error('Failed to mark read', err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      setLoading(true);
      // Optimistic state update
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
      await markAllNotificationsAsRead();
    } catch (err) {
      console.error('Failed to mark all read', err);
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string | null): IconName => {
    switch (type) {
      case 'achievement':
        return 'trophy';
      case 'subscription':
      case 'payment':
        return 'star';
      case 'streak':
        return 'flame';
      case 'adventure':
        return 'explore';
      default:
        return 'sparkles';
    }
  };

  const getTypeTone = (type: string | null) => {
    switch (type) {
      case 'achievement':
        return 'bg-sun-soft text-[#6a4800]';
      case 'streak':
        return 'bg-[#ffdbd0] text-coral-deep';
      case 'subscription':
      case 'payment':
        return 'bg-mint-soft text-[#1f6b24]';
      case 'adventure':
        return 'bg-sky-soft text-brand-deep';
      default:
        return 'bg-ice text-brand';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          refreshData();
        }}
        className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-line bg-white text-brand transition-colors hover:border-brand hover:bg-ice"
        aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
        aria-expanded={isOpen}
      >
        <Icon name="sparkles" size={20} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1 text-[11px] font-extrabold text-white shadow-sm animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="animate-pop fixed inset-x-3 top-[4.5rem] z-50 rounded-3xl border-[1.5px] border-line bg-white p-4 shadow-[var(--shadow-float)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96">
          <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-ink">Notifications</span>
              {unreadCount > 0 && (
                <span className="badge badge-coral normal-case tracking-normal">{unreadCount} new</span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                disabled={loading}
                className="min-h-8 rounded-full px-3 text-xs font-bold text-brand transition-colors hover:bg-sky-soft disabled:opacity-50"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-[60dvh] space-y-2 overflow-y-auto pr-1 sm:max-h-80">
            {notifications.length === 0 ? (
              <div className="py-8 text-center text-sm font-medium text-ink-soft">
                No notifications yet
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => !n.isRead && handleMarkAsRead(n.id)}
                  className={`group relative flex cursor-pointer gap-3 rounded-2xl p-3 transition-colors ${
                    n.isRead
                      ? 'bg-ice hover:bg-sky-soft/60'
                      : 'border border-brand/30 bg-sky-soft/70 hover:bg-sky-soft'
                  }`}
                >
                  <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${getTypeTone(n.type)}`}>
                    <Icon name={getTypeIcon(n.type)} size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className={`truncate text-sm ${n.isRead ? 'font-semibold text-ink-soft' : 'font-extrabold text-ink'}`}>
                        {n.title}
                      </p>
                      {!n.isRead && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-coral" />}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">{n.message}</p>
                    <span className="mt-1 block text-[11px] font-medium text-ink-soft/80">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

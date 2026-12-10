export interface UserSession {
  id: string;
  email: string;
  role: string;
  emailVerified: boolean;
  profile?: {
    firstName?: string | null;
    lastName?: string | null;
    avatarUrl?: string | null;
    englishLevel?: string | null;
    learningGoal?: string | null;
  };
}

export const AUTH_SESSION_EVENT = 'auth-session-updated';

function notifySessionChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_SESSION_EVENT));
  }
}

export const authStorage = {
  setTokens(accessToken: string, refreshToken: string, user?: UserSession) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
    if (user) {
      localStorage.setItem('user_session', JSON.stringify(user));
    }
    notifySessionChange();
  },

  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('access_token');
  },

  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('refresh_token');
  },

  getUser(): UserSession | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem('user_session');
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  setUser(user: UserSession) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('user_session', JSON.stringify(user));
    notifySessionChange();
  },

  clear() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_session');
    notifySessionChange();
  },
};

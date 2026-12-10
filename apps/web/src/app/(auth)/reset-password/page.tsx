'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { apiRequest } from '@/lib/api';

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await apiRequest('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, newPassword }),
      });
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to reset password. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="text-center p-4">
        <p className="text-danger text-sm mb-4">Invalid or missing password reset token.</p>
        <Link
          href="/forgot-password"
          className="text-brand font-bold text-sm hover:underline"
        >
          Request a new link
        </Link>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div className="mb-6 rounded-2xl border border-danger/30 bg-danger-soft p-3 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      {success ? (
        <div className="space-y-6 text-center">
          <div className="rounded-2xl border border-mint/30 bg-mint-soft p-4 text-sm font-semibold text-[#1f6b24]">
            Your password has been successfully reset! You can now log in with your new password.
          </div>
          <Link
            href="/login"
            className="btn btn-primary btn-lg w-full"
          >
            Go to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">New Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="input-kid"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">Confirm Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your new password"
              className="input-kid"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-lg w-full mt-2"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
            ) : null}
            {loading ? 'Resetting password...' : 'Update Password'}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="card-cloud p-6 sm:p-8 shadow-[var(--shadow-float)]">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-extrabold text-ink">Set New Password</h1>
        <p className="text-sm text-ink-soft mt-1">Choose a strong password for your account</p>
      </div>
      <Suspense fallback={<div className="text-center p-4 text-sm text-ink-soft">Loading...</div>}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}

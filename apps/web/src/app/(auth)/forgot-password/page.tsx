'use client';

import { useState } from 'react';
import Link from 'next/link';
import { apiRequest } from '@/lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await apiRequest('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      setSent(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-cloud p-6 sm:p-8 shadow-[var(--shadow-float)]">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-extrabold text-ink">Reset Password</h1>
        <p className="text-sm text-ink-soft mt-1">
          {sent
            ? 'Check your inbox for the reset link'
            : 'Enter your email address to receive a password reset link'}
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-danger/30 bg-danger-soft p-3 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      {sent ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-mint/30 bg-mint-soft p-4 text-sm font-semibold text-[#1f6b24] text-center">
            If an account exists for <span className="font-semibold">{email}</span>, we have sent instructions to reset your password.
          </div>
          <Link
            href="/login"
            className="btn btn-primary btn-lg w-full"
          >
            Back to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-kid"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-lg w-full"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
            ) : null}
            {loading ? 'Sending link...' : 'Send Reset Link'}
          </button>

          <p className="text-center text-sm text-ink-soft mt-6">
            Remember your password?{' '}
            <Link href="/login" className="font-semibold text-brand hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}

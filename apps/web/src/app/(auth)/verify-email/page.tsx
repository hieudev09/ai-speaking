'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { apiRequest } from '@/lib/api';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setError('Verification token is missing.');
      setLoading(false);
      return;
    }

    const verify = async () => {
      try {
        await apiRequest('/auth/verify-email', {
          method: 'POST',
          body: JSON.stringify({ token }),
        });
        setSuccess(true);
      } catch (err: any) {
        setError(err.message || 'Email verification failed. The link may have expired.');
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [token]);

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block w-8 h-8 border-4 border-brand border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-ink-soft">Verifying your email address...</p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-mint-soft text-[#1f6b24] flex items-center justify-center mx-auto text-xl font-bold">
          ✓
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-ink">Email Verified!</h2>
          <p className="text-sm text-ink-soft mt-1">Your email has been successfully verified.</p>
        </div>
        <Link
          href="/dashboard"
          className="btn btn-primary btn-lg w-full"
        >
          Go to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="text-center space-y-6">
      <div className="w-14 h-14 rounded-full bg-danger-soft text-danger flex items-center justify-center mx-auto text-xl font-bold">
        ✕
      </div>
      <div>
        <h2 className="text-xl font-extrabold text-ink">Verification Failed</h2>
        <p className="text-sm text-danger mt-1">{error}</p>
      </div>
      <Link
        href="/login"
        className="btn btn-soft w-full"
      >
        Back to Sign In
      </Link>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="card-cloud p-6 sm:p-8 shadow-[var(--shadow-float)]">
      <Suspense fallback={<div className="text-center p-4 text-sm text-ink-soft">Loading...</div>}>
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}

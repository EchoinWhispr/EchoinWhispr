'use client';

import { useAuth } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { Dashboard } from '@/components/Dashboard';
import LandingPage from '@/components/LandingPage';

/**
 * Root page component.
 *
 * Checks authentication status and renders appropriate content:
 * - While Clerk is initializing: shows a dark, sleek spinner (max 2.5s fallback to LandingPage)
 *   to eliminate any flash of the public landing page for authenticated users.
 * - For authenticated users: renders Dashboard directly.
 * - For unauthenticated users: renders LandingPage.
 */
export default function HomePage() {
  const { isSignedIn, isLoaded } = useAuth();
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (isLoaded) return;
    const timer = setTimeout(() => setTimedOut(true), 2500);
    return () => clearTimeout(timer);
  }, [isLoaded]);

  // Block rendering LandingPage only while Clerk is genuinely initializing
  if (!isLoaded && !timedOut) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (isSignedIn) {
    return <Dashboard />;
  }

  return <LandingPage />;
}

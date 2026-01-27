'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LOGIN_ROUTE } from '@/lib/routes';
import { useUserProfileStore } from '@/features/user-profile/stores/user-profile.store';

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useUserProfileStore((s) => s.data);
  const isLoading = useUserProfileStore((s) => s.isLoading);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        const query = searchParams.toString();
        const returnTo = query ? `${pathname}?${query}` : pathname;
        router.replace(`${LOGIN_ROUTE}?returnTo=${encodeURIComponent(returnTo)}`);
      } else if (user.memberships && user.memberships.length > 0) {
        // If user already has bands, redirect to dashboard
        router.replace('/');
      }
    }
  }, [user, isLoading, router, pathname, searchParams]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || (user.memberships && user.memberships.length > 0)) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4">
      {children}
    </div>
  );
}

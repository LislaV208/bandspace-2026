import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { getUserProfileServer } from '@/services/user.server';
import { redirect } from 'next/navigation';

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserProfileServer();

  if (!user) {
    redirect('/login');
  }

  if (!user.memberships || user.memberships.length === 0) {
    redirect('/welcome');
  }

  return (
    <div className="flex min-h-screen bg-[#020617]">
      <Sidebar />
      <main className="flex-1 min-w-0 flex flex-col pt-16 lg:pt-0">
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
           {children}
        </div>
      </main>
    </div>
  );
}

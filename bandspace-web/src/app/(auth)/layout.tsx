"use client";

import { useAuth } from "@/context/AuthContext";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, user } = useAuth();

  // Show spinner if loading OR if user is already authenticated (waiting for redirect to happen)
  if (isLoading || user) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-4">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-96 bg-linear-to-b from-indigo-900/20 to-transparent pointer-events-none" />

      <div className="w-full max-w-md relative z-10">{children}</div>

      <footer className="mt-8 text-slate-500 text-xs text-center">
        &copy; 2026 BandSpace. Built for Musicians.
      </footer>
    </div>
  );
}

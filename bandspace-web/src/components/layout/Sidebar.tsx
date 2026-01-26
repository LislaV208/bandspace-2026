"use client";

import { Logo } from "@/components/Logo";
import { useAuthSessionStore } from "@/features/auth/stores/auth-session.store";
import { BandSwitcher } from "@/features/bands/BandSwitcher";
import { useUserProfileStore } from "@/features/user-profile/stores/user-profile.store";
import { clsx } from "clsx";
import { LayoutDashboard, LogOut, Menu, Music, Users, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logout = useAuthSessionStore((state) => state.logout);
  const user = useUserProfileStore((state) => state.data);  

  const menuItems = [
    { href: "/", label: "Pulpit", icon: <LayoutDashboard size={20} /> },
    // { href: "/calendar", label: "Kalendarz", icon: <Calendar size={20} /> },
    { href: "/music", label: "Muzyka", icon: <Music size={20} /> },
    { href: "/band-management", label: "Zespół", icon: <Users size={20} /> },
    // { href: "/files", label: "Pliki", icon: <Folder size={20} /> },
    // { href: "/finance", label: "Finanse", icon: <DollarSign size={20} /> },
  ];

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  const displayName = user?.displayName || "Użytkownik";
  const email = user?.email || "";
  const avatarUrl = user?.photoURL;

  return (
    <>
      {/* Mobile Header Trigger */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#0B1120] border-b border-slate-800 p-4 flex items-center justify-between">
        <Logo size="md" />
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-slate-400"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#0B1120] border-r border-slate-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* 1. Brand Logo */}
          <div className="p-6 pb-2">
            <Logo size="xl" />
          </div>

          {/* 2. Workspace Selector */}
          <div className="px-4 py-2"><BandSwitcher /></div>

          {/* Navigation */}
          <div className="flex-1 px-4 mt-2 flex flex-col gap-2 overflow-y-auto">
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={clsx(
                      "w-full flex items-center gap-4 px-4 py-3 rounded-r-lg transition-all duration-200 group text-sm font-medium border-l-2",
                      isActive
                        ? "bg-white/5 border-brand-400 text-white"
                        : "text-slate-400 hover:text-white hover:bg-white/5 border-transparent"
                    )}
                  >
                    <span
                      className={clsx(
                        isActive
                          ? "text-brand-400"
                          : "text-slate-500 group-hover:text-slate-300"
                      )}
                    >
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex-1" />

            {/* Bottom Actions */}

            <div className="pt-2 pb-4 space-y-1">
              {/* <Link
                href="/settings"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 group text-sm font-medium"
              >
                <span className="text-slate-500 group-hover:text-slate-300">
                  <Settings size={20} />
                </span>
                Ustawienia
              </Link> */}

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);

                  logout();
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 group text-sm font-medium"
              >
                <span className="text-slate-500 group-hover:text-red-400">
                  <LogOut size={20} />
                </span>
                Wyloguj
              </button>
            </div>
          </div>

          {/* Footer/User Profile */}

          <div className="h-20 flex items-center px-4 border-t border-slate-800 bg-[#0F172A]/50">
            <div className="flex items-center gap-3 w-full">
              {avatarUrl ? (
                <div className="relative w-10 h-10 rounded-full border border-brand-500/20 overflow-hidden">
                  <Image
                    src={avatarUrl}
                    alt="Avatar"
                    fill
                    sizes="40px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-xs font-bold text-brand-400 shrink-0">
                  {getInitials(displayName)}
                </div>
              )}

              <div className="flex flex-col min-w-0 overflow-hidden">
                <span
                  className="text-sm font-bold text-white truncate"
                  title={displayName}
                >
                  {displayName}
                </span>

                <span className="text-xs text-slate-500 truncate" title={email}>
                  {email}
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

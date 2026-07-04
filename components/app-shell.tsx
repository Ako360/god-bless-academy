"use client";

import { useState } from "react";
import { AppSidebar } from "./app-sidebar";
import { Bell, Search, Menu, X } from "lucide-react";
import type { UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>("admin");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh grain-overlay">
      {/* Atmospheric blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar - desktop */}
      <div className="hidden lg:block">
        <AppSidebar currentRole={currentRole} onRoleChange={setCurrentRole} />
      </div>

      {/* Sidebar - mobile */}
      <div className={cn("lg:hidden fixed inset-y-0 left-0 z-50 transition-transform duration-300", mobileMenuOpen ? "translate-x-0" : "-translate-x-full")}>
        <AppSidebar currentRole={currentRole} onRoleChange={setCurrentRole} />
      </div>

      {/* Main content */}
      <main className="lg:ml-[260px] relative z-10">
        {/* Top header bar */}
        <header className="sticky top-0 z-20 backdrop-blur-xl bg-[#F4F1FA]/80 border-b border-slate-200/60">
          <div className="flex items-center gap-4 px-6 py-3">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-xl hover:bg-white/60 cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search students, staff, classes..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/60 border border-slate-200/60 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/30 focus:border-[#1D4E89]/40 transition-all"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Academic year badge */}
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1D4E89]/10 text-[#1D4E89] text-xs font-semibold">
                2025/2026 — Term 2
              </span>

              {/* Notifications */}
              <button className="relative p-2 rounded-xl hover:bg-white/60 transition-colors cursor-pointer" aria-label="Notifications">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#E85D2A] rounded-full" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
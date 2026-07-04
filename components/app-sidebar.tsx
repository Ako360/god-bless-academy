"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  UserCog,
  Building2,
  Settings,
  Activity,
  ChevronDown,
  LogOut,
  School,
  UserCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/lib/types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles: UserRole[];
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ["admin", "teacher", "parent", "student", "accountant"],
  },
  {
    label: "Students",
    href: "/students",
    icon: <Users className="w-5 h-5" />,
    roles: ["admin", "teacher", "parent"],
  },
  {
    label: "Academics",
    href: "/academics",
    icon: <BookOpen className="w-5 h-5" />,
    roles: ["admin", "teacher", "parent", "student"],
    children: [
      { label: "Timetable", href: "/academics/timetable" },
      { label: "Grades", href: "/academics/grades" },
      { label: "Report Cards", href: "/academics/reports" },
    ],
  },
  {
    label: "Attendance",
    href: "/attendance",
    icon: <CalendarCheck className="w-5 h-5" />,
    roles: ["admin", "teacher", "parent", "student"],
  },
  {
    label: "User Management",
    href: "/users",
    icon: <UserCog className="w-5 h-5" />,
    roles: ["admin"],
  },
  {
    label: "Staff Directory",
    href: "/staff",
    icon: <GraduationCap className="w-5 h-5" />,
    roles: ["admin"],
  },
  {
    label: "School Structure",
    href: "/school-structure",
    icon: <Building2 className="w-5 h-5" />,
    roles: ["admin"],
  },
  {
    label: "Activity Log",
    href: "/activity-log",
    icon: <Activity className="w-5 h-5" />,
    roles: ["admin"],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Settings className="w-5 h-5" />,
    roles: ["admin"],
  },
];

const roleLabels: Record<UserRole, string> = {
  admin: "Administrator",
  teacher: "Teacher",
  parent: "Parent",
  student: "Student",
  accountant: "Accountant",
};

const roleColors: Record<UserRole, string> = {
  admin: "bg-amber-400/20 text-amber-300",
  teacher: "bg-blue-400/20 text-blue-300",
  parent: "bg-emerald-400/20 text-emerald-300",
  student: "bg-purple-400/20 text-purple-300",
  accountant: "bg-rose-400/20 text-rose-300",
};

export function AppSidebar({ currentRole, onRoleChange }: { currentRole: UserRole; onRoleChange: (role: UserRole) => void }) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label) ? prev.filter((m) => m !== label) : [...prev, label]
    );
  };

  const filteredItems = navItems.filter((item) => item.roles.includes(currentRole));

  return (
    <aside className="w-[260px] min-h-dvh bg-[#0F2744] flex flex-col border-r border-[#1A3A5C] fixed left-0 top-0 z-40">
      {/* School Logo/Name */}
      <div className="p-5 border-b border-[#1A3A5C]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-[#F8B400] to-[#E09800] flex items-center justify-center flex-shrink-0">
            <School className="w-5 h-5 text-[#0F2744]" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold text-white font-mono leading-tight">God Bless</h1>
            <p className="text-[11px] text-slate-400 font-medium">Academy</p>
          </div>
        </div>
      </div>

      {/* Role Switcher (Demo) */}
      <div className="px-4 py-3 border-b border-[#1A3A5C]">
        <button
          onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1A3A5C]/60 hover:bg-[#1A3A5C] transition-colors cursor-pointer">
            <UserCircle className="w-5 h-5 text-slate-400" />
          <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full", roleColors[currentRole])}>
            {roleLabels[currentRole]}
          </span>
          <ChevronDown className={cn("w-4 h-4 text-slate-500 ml-auto transition-transform", showRoleSwitcher && "rotate-180")} />
        </button>
        {showRoleSwitcher && (
          <div className="mt-2 space-y-1">
            {(Object.keys(roleLabels) as UserRole[]).map((role) => (
              <button
                key={role}
                onClick={() => { onRoleChange(role); setShowRoleSwitcher(false); }}
                className={cn(
                  "w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer",
                  currentRole === role ? "bg-[#F8B400]/20 text-[#F8B400]" : "text-slate-400 hover:text-white hover:bg-[#1A3A5C]/60"
                )}
              >
                {roleLabels[role]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-3 overflow-y-auto">
        <div className="space-y-0.5">
          {filteredItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            const isOpen = openMenus.includes(item.label);
            const hasChildren = item.children && item.children.length > 0;

            return (
              <div key={item.label}>
                {hasChildren ? (
                  <button
                    onClick={() => toggleMenu(item.label)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer",
                      isActive
                        ? "bg-[#F8B400]/15 text-[#F8B400] border-l-3 border-[#F8B400]"
                        : "text-slate-400 hover:text-white hover:bg-[#1A3A5C]/50"
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                      isActive
                        ? "bg-[#F8B400]/15 text-[#F8B400] border-l-3 border-[#F8B400]"
                        : "text-slate-400 hover:text-white hover:bg-[#1A3A5C]/50"
                    )}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                )}
                {hasChildren && isOpen && (
                  <div className="ml-8 mt-1 space-y-0.5">
                    {item.children!.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block px-3 py-2 rounded-lg text-[13px] font-medium transition-colors",
                            childActive ? "text-[#F8B400] bg-[#F8B400]/10" : "text-slate-500 hover:text-slate-300 hover:bg-[#1A3A5C]/30"
                          )}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#1A3A5C]">
        <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1D4E89] to-[#2B6CB0] flex items-center justify-center text-white text-sm font-bold">
            KM
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Kwame Mensah</p>
            <p className="text-[11px] text-slate-500 truncate">kwame@gba.edu.gh</p>
          </div>
          <button className="text-slate-500 hover:text-slate-300 cursor-pointer" aria-label="Logout">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
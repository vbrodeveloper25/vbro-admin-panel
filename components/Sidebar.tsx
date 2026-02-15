"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Building2,
  Handshake,
  Shield,
  Key,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useAppDispatch } from "@/store/hooks";
import { signOut } from "@/store/slices/authSlice";
import { IconButton } from "@/components/ui";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/bookings", label: "Bookings", icon: Calendar },
  { href: "/users", label: "Users", icon: Users },
  { href: "/vbro-branches", label: "VBro Branches", icon: Building2 },
  { href: "/partners", label: "Partners", icon: Handshake },
  { href: "/roles", label: "Roles", icon: Shield },
  { href: "/permissions", label: "Permissions", icon: Key },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    dispatch(signOut());
    router.replace("/login");
    router.refresh();
  }

  return (
    <aside
      className={`relative flex flex-col border-r border-vbro-border bg-vbro-bg-elevated transition-[width] duration-200 dark:bg-vbro-bg-muted ${
        collapsed ? "w-[72px]" : "w-56"
      }`}
    >
      <div className="flex h-16 items-center border-b border-vbro-border dark:border-vbro-border-muted">
        <div
          className={`flex flex-1 items-center gap-3 overflow-hidden ${
            collapsed ? "justify-center px-0" : "px-4"
          }`}
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-vbro bg-vbro-bg-muted dark:bg-vbro-bg-elevated">
            <Image
              src="/vbro-logo.png"
              alt="VBRO"
              fill
              className="object-contain p-0.5"
              sizes="36px"
              priority
            />
          </div>
          {!collapsed && (
            <span className="truncate text-lg font-semibold tracking-tight text-vbro-fg dark:text-vbro-fg">
              VBRO
            </span>
          )}
        </div>
        <IconButton
          size="sm"
          variant="outline"
          onClick={() => setCollapsed((c) => !c)}
          className="absolute -right-3 top-20 z-10 shadow-[var(--vbro-shadow-sm)]"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </IconButton>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-0.5 px-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-3 rounded-vbro-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    collapsed ? "justify-center px-2" : ""
                  } ${
                    isActive
                      ? "bg-vbro-primary-muted text-vbro-fg dark:bg-vbro-bg-elevated dark:text-vbro-fg"
                      : "text-vbro-fg-muted hover:bg-vbro-bg-muted hover:text-vbro-fg dark:text-vbro-fg-subtle dark:hover:bg-vbro-bg-elevated dark:hover:text-vbro-fg"
                  }`}
                  title={collapsed ? label : undefined}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="border-t border-vbro-border p-2 dark:border-vbro-border-muted">
        <button
          type="button"
          onClick={handleSignOut}
          className={`flex w-full items-center gap-3 rounded-vbro-lg px-3 py-2.5 text-sm font-medium text-vbro-fg-muted transition-colors hover:bg-vbro-bg-muted hover:text-vbro-fg dark:text-vbro-fg-subtle dark:hover:bg-vbro-bg-elevated dark:hover:text-vbro-fg ${
            collapsed ? "justify-center px-2" : ""
          }`}
          title={collapsed ? "Sign out" : undefined}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>Sign out</span>}
        </button>
      </div>
    </aside>
  );
}

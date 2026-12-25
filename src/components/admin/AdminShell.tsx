"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  ExternalLink,
  Home,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/dashboard/home", label: "Konten Home", icon: Home },
  { href: "/admin/dashboard/profil", label: "Profil Bisnis", icon: Building2 },
  { href: "/admin/dashboard/galeri", label: "Galeri", icon: Images },
  { href: "/admin/dashboard/contact", label: "Pesan Masuk", icon: Mail },
  { href: "/admin/dashboard/settings", label: "Pengaturan", icon: Settings },
];

interface AdminShellProps {
  userName: string;
  userEmail: string;
  children: React.ReactNode;
}

export function AdminShell({ userName, userEmail, children }: AdminShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/admin/login" });
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="mt-6 flex-1 space-y-1 px-3" aria-label="Navigasi Dashboard">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
              active
                ? "bg-[#0B3D91] text-white shadow-[0_8px_20px_-8px_rgba(11,61,145,0.55)]"
                : "text-[#475569] hover:bg-[#EAF3FF] hover:text-[#0B3D91]"
            )}
          >
            <Icon className="h-[18px] w-[18px] shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#F5F8FD] text-[#071B35]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#071B35]/8 bg-white lg:fixed lg:inset-y-0 lg:flex">
        <div className="flex h-[72px] items-center border-b border-[#071B35]/8 px-5">
          <Link href="/admin/dashboard">
            <BrandLogo variant="dark" />
          </Link>
        </div>

        {renderNavLinks()}

        <div className="border-t border-[#071B35]/8 p-4 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#F5F8FD] hover:text-[#0B3D91]"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="absolute inset-0 bg-[#071B35]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col bg-white shadow-2xl"
            >
              <div className="flex h-[72px] items-center justify-between border-b border-[#071B35]/8 px-5">
                <BrandLogo variant="dark" />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Tutup menu"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderNavLinks(() => setSidebarOpen(false))}
              <div className="border-t border-[#071B35]/8 p-4 space-y-2">
                <Link
                  href="/"
                  target="_blank"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium text-[#64748B] hover:bg-[#F5F8FD]"
                >
                  <span>Lihat Website Publik</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Keluar</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-[#071B35]/8 bg-white/85 px-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu navigasi"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#071B35] hover:bg-[#EAF3FF] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1565C0] uppercase">
                CMS Admin
              </p>
              <p className="font-display text-sm font-semibold text-[#071B35]">
                PT SARANA MITRALINDO UTAMA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-[#071B35]">{userName}</p>
              <p className="text-[11px] text-[#64748B]">{userEmail}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF3FF] text-xs font-bold text-[#0B3D91]">
              {userName.slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Building2,
  Clock,
  Images,
  Mail,
} from "lucide-react";
import { getDashboardStats } from "@/lib/data";
import { formatDateTimeID, MESSAGE_STATUS_LABELS } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const cards = [
    {
      label: "Total Gambar Galeri",
      value: stats.totalGalleries,
      sub: `${stats.publishedGalleries} dipublikasikan`,
      href: "/admin/dashboard/galeri",
      icon: Images,
    },
    {
      label: "Bagian Profil Bisnis",
      value: stats.totalProfiles,
      sub: `${stats.totalBusinessFields} bidang usaha`,
      href: "/admin/dashboard/profil",
      icon: Building2,
    },
    {
      label: "Pesan Masuk",
      value: stats.totalMessages,
      sub: `${stats.unreadMessages} belum dibaca`,
      href: "/admin/dashboard/contact",
      icon: Mail,
    },
    {
      label: "Kategori Galeri",
      value: stats.totalCategories,
      sub: "Struktur filter galeri",
      href: "/admin/dashboard/galeri",
      icon: Briefcase,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#071B35] sm:text-3xl">
          Ringkasan Konten
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Kelola seluruh informasi website PT SARANA MITRALINDO UTAMA dari satu tempat.
        </p>
      </div>

      {!stats.isDatabaseConnected && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-semibold">Database PostgreSQL belum terhubung</p>
            <p className="mt-1 text-xs leading-relaxed text-amber-800">
              Lengkapi <code className="rounded bg-amber-100 px-1">DATABASE_URL</code> di file{" "}
              <code className="rounded bg-amber-100 px-1">.env</code>, lalu jalankan{" "}
              <code className="rounded bg-amber-100 px-1">npx prisma migrate dev</code> dan{" "}
              <code className="rounded bg-amber-100 px-1">npx tsx prisma/seed.ts</code>.
            </p>
          </div>
        </div>
      )}

      {/* Minimalist Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-3xl border border-[#071B35]/8 bg-white p-6 transition-all duration-300 hover:border-[#1565C0]/30 hover:shadow-[0_12px_32px_-16px_rgba(11,61,145,0.2)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowRight className="h-4 w-4 text-slate-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#0B3D91]" />
              </div>
              <p className="mt-5 font-display text-3xl font-semibold text-[#071B35]">
                {card.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#071B35]">
                {card.label}
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity & Messages */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Activities */}
        <section className="rounded-3xl border border-[#071B35]/8 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[#071B35]">
              Aktivitas Terbaru
            </h2>
            <Clock className="h-4 w-4 text-[#64748B]" />
          </div>

          {stats.recentActivities.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-[#F5F8FD] px-4 py-8 text-center text-xs text-[#64748B]">
              Belum ada catatan aktivitas admin.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-[#071B35]/6">
              {stats.recentActivities.map((act) => (
                <li key={act.id} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-sm font-medium text-[#071B35]">
                    {act.summary}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {act.userName || "Admin"} · {formatDateTimeID(act.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Messages */}
        <section className="rounded-3xl border border-[#071B35]/8 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[#071B35]">
              Pesan Terbaru
            </h2>
            <Link
              href="/admin/dashboard/contact"
              className="text-xs font-semibold text-[#1565C0] hover:text-[#0B3D91]"
            >
              Lihat semua
            </Link>
          </div>

          {stats.recentMessages.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-[#F5F8FD] px-4 py-8 text-center text-xs text-[#64748B]">
              Belum ada pesan masuk melalui contact form.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-[#071B35]/6">
              {stats.recentMessages.map((msg) => (
                <li key={msg.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#071B35]">
                        {msg.subject}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {msg.fullName} · {formatDateTimeID(msg.createdAt)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                        msg.status === "UNREAD"
                          ? "bg-[#EAF3FF] text-[#0B3D91]"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {MESSAGE_STATUS_LABELS[msg.status] || msg.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

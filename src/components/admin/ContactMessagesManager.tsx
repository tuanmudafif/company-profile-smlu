"use client";

import React, { useMemo, useState } from "react";
import {
  Eye,
  Mail,
  MessageCircle,
  Search,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";
import {
  buildWhatsAppUrl,
  cn,
  formatDateTimeID,
  MESSAGE_STATUS_LABELS,
} from "@/lib/utils";
import type { ContactMessageDTO, MessageStatus } from "@/types";

interface ContactMessagesManagerProps {
  initialMessages: ContactMessageDTO[];
  fromDatabase: boolean;
}

const PAGE_SIZE = 8;

export function ContactMessagesManager({
  initialMessages,
  fromDatabase,
}: ContactMessagesManagerProps) {
  const { toast } = useToast();
  const [messages, setMessages] = useState(initialMessages);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ContactMessageDTO | null>(null);
  const [notes, setNotes] = useState("");
  const [updating, setUpdating] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      const matchStatus = statusFilter === "ALL" || m.status === statusFilter;
      const matchQ =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [messages, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openMessage = async (msg: ContactMessageDTO) => {
    setSelected(msg);
    setNotes(msg.notes || "");
    if (msg.status === "UNREAD") {
      try {
        const res = await fetch(`/api/admin/messages/${msg.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "READ" }),
        });
        if (res.ok) {
          setMessages((prev) =>
            prev.map((m) => (m.id === msg.id ? { ...m, status: "READ" } : m))
          );
          setSelected((prev) => (prev ? { ...prev, status: "READ" } : null));
        }
      } catch {
        // non-blocking
      }
    }
  };

  const updateStatus = async (status: MessageStatus) => {
    if (!selected) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/messages/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal memperbarui status.");
      setMessages((prev) =>
        prev.map((m) =>
          m.id === selected.id ? { ...m, status, notes } : m
        )
      );
      setSelected((prev) => (prev ? { ...prev, status, notes } : null));
      toast({ type: "success", title: "Status pesan diperbarui" });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal memperbarui",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (msg: ContactMessageDTO) => {
    if (!confirm(`Hapus pesan dari "${msg.fullName}"?`)) return;
    try {
      const res = await fetch(`/api/admin/messages/${msg.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal menghapus pesan.");
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      if (selected?.id === msg.id) setSelected(null);
      toast({ type: "success", title: "Pesan dihapus" });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal menghapus",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-[#071B35]">
          Pesan Masuk
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Daftar pesan pengunjung dari formulir halaman Contact.
        </p>
      </div>

      {!fromDatabase && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Database belum terhubung. Hubungkan PostgreSQL untuk menyimpan dan membaca pesan masuk.
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col justify-between gap-3 rounded-3xl border border-[#071B35]/8 bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Cari pengirim atau subjek..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="h-10 w-full rounded-full border border-[#071B35]/12 bg-[#F8FAFC] pr-3 pl-9 text-xs focus:border-[#1565C0] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-full border border-[#071B35]/12 bg-[#F8FAFC] px-4 text-xs font-medium text-[#071B35]"
        >
          <option value="ALL">Semua Status</option>
          <option value="UNREAD">Belum Dibaca</option>
          <option value="READ">Dibaca</option>
          <option value="REPLIED">Dibalas</option>
          <option value="ARCHIVED">Diarsipkan</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-3xl border border-[#071B35]/8 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-[#071B35]/8 bg-[#F8FAFC] text-[11px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
              <tr>
                <th className="px-6 py-4">Pengirim</th>
                <th className="px-6 py-4">Subjek</th>
                <th className="px-6 py-4">Waktu</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#071B35]/6">
              {paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-sm text-[#64748B]"
                  >
                    Belum ada pesan masuk.
                  </td>
                </tr>
              ) : (
                paginated.map((msg) => (
                  <tr
                    key={msg.id}
                    className={cn(
                      "hover:bg-[#F5F8FD]/70",
                      msg.status === "UNREAD" && "bg-[#EAF3FF]/30"
                    )}
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-[#071B35]">
                        {msg.fullName}
                      </p>
                      <p className="text-xs text-[#64748B]">{msg.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="max-w-xs truncate font-medium text-[#071B35]">
                        {msg.subject}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-xs text-[#64748B]">
                      {formatDateTimeID(msg.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                          msg.status === "UNREAD" &&
                            "bg-[#EAF3FF] text-[#0B3D91]",
                          msg.status === "READ" &&
                            "bg-slate-100 text-slate-700",
                          msg.status === "REPLIED" &&
                            "bg-emerald-50 text-emerald-700",
                          msg.status === "ARCHIVED" &&
                            "bg-amber-50 text-amber-700"
                        )}
                      >
                        {MESSAGE_STATUS_LABELS[msg.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openMessage(msg)}
                          className="rounded-lg p-2 text-[#1565C0] hover:bg-[#EAF3FF]"
                          aria-label="Lihat pesan"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(msg)}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          aria-label="Hapus pesan"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[#071B35]/8 px-6 py-3.5 text-xs text-[#64748B]">
            <span>
              Halaman {safePage} dari {totalPages} ({filtered.length} pesan)
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Sebelumnya
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Berikutnya
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.subject || "Detail Pesan"}
        description={
          selected
            ? `Dari ${selected.fullName} · ${formatDateTimeID(selected.createdAt)}`
            : undefined
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 rounded-2xl bg-[#F5F8FD] p-4 text-xs sm:grid-cols-2">
              <div>
                <p className="text-[#64748B]">Email</p>
                <p className="mt-0.5 font-semibold text-[#071B35] break-all">
                  {selected.email}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Nomor Telepon</p>
                <p className="mt-0.5 font-semibold text-[#071B35]">
                  {selected.phone}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#64748B]">Isi Pesan</p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#071B35]">
                {selected.message}
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
                Catatan Internal Admin
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tambahkan catatan tindak lanjut..."
                className="w-full rounded-xl border border-[#071B35]/12 px-3 py-2 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#EAF3FF] px-4 text-xs font-semibold text-[#0B3D91] hover:bg-[#d8e9ff]"
              >
                <Mail className="h-3.5 w-3.5" />
                Balas Email
              </a>
              <a
                href={buildWhatsAppUrl(
                  selected.phone,
                  `Halo ${selected.fullName}, menindaklanjuti pesan Anda mengenai "${selected.subject}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0B3D91] px-4 text-xs font-semibold text-white hover:bg-[#1565C0]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Hubungi WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#071B35]/8 pt-4">
              <div className="flex flex-wrap gap-2">
                {(["READ", "REPLIED", "ARCHIVED"] as MessageStatus[]).map(
                  (st) => (
                    <Button
                      key={st}
                      size="sm"
                      variant={selected.status === st ? "primary" : "outline"}
                      disabled={updating}
                      onClick={() => updateStatus(st)}
                    >
                      Tandai {MESSAGE_STATUS_LABELS[st]}
                    </Button>
                  )
                )}
              </div>
              <Button
                size="sm"
                variant="danger"
                onClick={() => handleDelete(selected)}
              >
                Hapus
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

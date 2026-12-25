"use client";

import React, { useMemo, useState } from "react";
import {
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { cn, PROFILE_SECTION_LABELS, slugify } from "@/lib/utils";
import type {
  BusinessFieldDTO,
  CompanyProfileDTO,
  ProfileSectionType,
} from "@/types";

interface ProfileManagerProps {
  initialProfiles: CompanyProfileDTO[];
  initialFields: BusinessFieldDTO[];
  fromDatabase: boolean;
}

const SECTION_TYPES: ProfileSectionType[] = [
  "ABOUT",
  "HISTORY",
  "VISION",
  "MISSION",
  "VALUES",
  "ADDITIONAL",
];

const ICON_OPTIONS = [
  "Building2",
  "Layers",
  "Briefcase",
  "Compass",
  "ShieldCheck",
  "Globe2",
  "Target",
  "Sparkles",
];

const PAGE_SIZE = 6;

export function ProfileManager({
  initialProfiles,
  initialFields,
  fromDatabase,
}: ProfileManagerProps) {
  const { toast } = useToast();
  const [tab, setTab] = useState<"profiles" | "fields">("profiles");
  const [profiles, setProfiles] = useState(initialProfiles);
  const [fields, setFields] = useState(initialFields);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [page, setPage] = useState(1);

  // Profile modal
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<CompanyProfileDTO | null>(null);
  const [profileForm, setProfileForm] = useState({
    sectionKey: "",
    sectionType: "ABOUT" as ProfileSectionType,
    eyebrow: "",
    title: "",
    content: "",
    imageUrl: "",
    imagePublicId: null as string | null,
    sortOrder: 0,
    isPublished: true,
  });

  // Business field modal
  const [fieldModalOpen, setFieldModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<BusinessFieldDTO | null>(null);
  const [fieldForm, setFieldForm] = useState({
    title: "",
    summary: "",
    description: "",
    iconName: "Building2",
    imageUrl: "",
    imagePublicId: null as string | null,
    sortOrder: 0,
    isPublished: true,
  });

  const [saving, setSaving] = useState(false);

  const filteredProfiles = useMemo(() => {
    return profiles.filter((p) => {
      const matchType = typeFilter === "ALL" || p.sectionType === typeFilter;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.sectionKey.toLowerCase().includes(q);
      return matchType && matchQ;
    });
  }, [profiles, search, typeFilter]);

  const filteredFields = useMemo(() => {
    const q = search.trim().toLowerCase();
    return fields.filter(
      (f) =>
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q)
    );
  }, [fields, search]);

  const totalItems =
    tab === "profiles" ? filteredProfiles.length : filteredFields.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedProfiles = filteredProfiles.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  const paginatedFields = filteredFields.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openCreateProfile = () => {
    setEditingProfile(null);
    setProfileForm({
      sectionKey: "",
      sectionType: "ABOUT",
      eyebrow: "",
      title: "",
      content: "",
      imageUrl: "",
      imagePublicId: null,
      sortOrder: profiles.length + 1,
      isPublished: true,
    });
    setProfileModalOpen(true);
  };

  const openEditProfile = (item: CompanyProfileDTO) => {
    setEditingProfile(item);
    setProfileForm({
      sectionKey: item.sectionKey,
      sectionType: item.sectionType,
      eyebrow: item.eyebrow || "",
      title: item.title,
      content: item.content,
      imageUrl: item.imageUrl || "",
      imagePublicId: item.imagePublicId,
      sortOrder: item.sortOrder,
      isPublished: item.isPublished,
    });
    setProfileModalOpen(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...profileForm,
        sectionKey: profileForm.sectionKey || slugify(profileForm.title),
      };
      const url = editingProfile
        ? `/api/admin/profiles/${editingProfile.id}`
        : "/api/admin/profiles";
      const method = editingProfile ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        data?: CompanyProfileDTO;
        error?: string;
      };
      if (!res.ok || !json.data) {
        throw new Error(json.error || "Gagal menyimpan bagian profil.");
      }

      const saved = json.data;
      setProfiles((prev) =>
        editingProfile
          ? prev.map((p) => (p.id === saved.id ? saved : p))
          : [...prev, saved]
      );
      setProfileModalOpen(false);
      toast({
        type: "success",
        title: editingProfile ? "Profil diperbarui" : "Profil ditambahkan",
      });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal menyimpan",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProfile = async (item: CompanyProfileDTO) => {
    if (!confirm(`Hapus bagian "${item.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/profiles/${item.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal menghapus.");
      setProfiles((prev) => prev.filter((p) => p.id !== item.id));
      toast({ type: "success", title: "Bagian profil dihapus" });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal menghapus",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    }
  };

  const openCreateField = () => {
    setEditingField(null);
    setFieldForm({
      title: "",
      summary: "",
      description: "",
      iconName: "Building2",
      imageUrl: "",
      imagePublicId: null,
      sortOrder: fields.length + 1,
      isPublished: true,
    });
    setFieldModalOpen(true);
  };

  const openEditField = (item: BusinessFieldDTO) => {
    setEditingField(item);
    setFieldForm({
      title: item.title,
      summary: item.summary,
      description: item.description,
      iconName: item.iconName || "Building2",
      imageUrl: item.imageUrl || "",
      imagePublicId: item.imagePublicId,
      sortOrder: item.sortOrder,
      isPublished: item.isPublished,
    });
    setFieldModalOpen(true);
  };

  const handleSaveField = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingField
        ? `/api/admin/business-fields/${editingField.id}`
        : "/api/admin/business-fields";
      const method = editingField ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fieldForm),
      });
      const json = (await res.json()) as {
        data?: BusinessFieldDTO;
        error?: string;
      };
      if (!res.ok || !json.data) {
        throw new Error(json.error || "Gagal menyimpan bidang usaha.");
      }

      const saved = json.data;
      setFields((prev) =>
        editingField
          ? prev.map((f) => (f.id === saved.id ? saved : f))
          : [...prev, saved]
      );
      setFieldModalOpen(false);
      toast({
        type: "success",
        title: editingField ? "Bidang usaha diperbarui" : "Bidang usaha ditambahkan",
      });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal menyimpan",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteField = async (item: BusinessFieldDTO) => {
    if (!confirm(`Hapus bidang usaha "${item.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/business-fields/${item.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal menghapus.");
      setFields((prev) => prev.filter((f) => f.id !== item.id));
      toast({ type: "success", title: "Bidang usaha dihapus" });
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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[#071B35]">
            Profil Bisnis & Bidang Usaha
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Kelola Tentang Kami, Sejarah, Visi, Misi, Nilai Perusahaan, dan Bidang Usaha.
          </p>
        </div>
        <Button
          onClick={tab === "profiles" ? openCreateProfile : openCreateField}
        >
          <Plus className="h-4 w-4" />
          {tab === "profiles" ? "Tambah Bagian Profil" : "Tambah Bidang Usaha"}
        </Button>
      </div>

      {!fromDatabase && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Menampilkan template awal karena database belum terhubung.
        </div>
      )}

      {/* Tabs + Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#071B35]/8 bg-white p-4 sm:flex-row sm:items-center">
        <div className="inline-flex rounded-full bg-[#F5F8FD] p-1">
          <button
            type="button"
            onClick={() => {
              setTab("profiles");
              setPage(1);
            }}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all",
              tab === "profiles"
                ? "bg-[#0B3D91] text-white"
                : "text-[#64748B] hover:text-[#071B35]"
            )}
          >
            Bagian Profil ({profiles.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("fields");
              setPage(1);
            }}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all",
              tab === "fields"
                ? "bg-[#0B3D91] text-white"
                : "text-[#64748B] hover:text-[#071B35]"
            )}
          >
            Bidang Usaha ({fields.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Cari..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-9 rounded-full border border-[#071B35]/12 bg-[#F8FAFC] pr-3 pl-9 text-xs focus:border-[#1565C0] focus:bg-white focus:outline-none"
            />
          </div>

          {tab === "profiles" && (
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPage(1);
              }}
              className="h-9 rounded-full border border-[#071B35]/12 bg-[#F8FAFC] px-3 text-xs font-medium text-[#071B35] focus:border-[#1565C0] focus:outline-none"
            >
              <option value="ALL">Semua Tipe</option>
              {SECTION_TYPES.map((t) => (
                <option key={t} value={t}>
                  {PROFILE_SECTION_LABELS[t]}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-3xl border border-[#071B35]/8 bg-white">
        <div className="overflow-x-auto">
          {tab === "profiles" ? (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#071B35]/8 bg-[#F8FAFC] text-[11px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                <tr>
                  <th className="px-6 py-4">Judul & Key</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Urutan</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#071B35]/6">
                {paginatedProfiles.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-sm text-[#64748B]"
                    >
                      Tidak ada data bagian profil yang cocok.
                    </td>
                  </tr>
                ) : (
                  paginatedProfiles.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F5F8FD]/60">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-[#071B35]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#64748B]">
                          {item.sectionKey}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-[#EAF3FF] px-3 py-1 text-[11px] font-semibold text-[#0B3D91]">
                          {PROFILE_SECTION_LABELS[item.sectionType]}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-[#64748B]">
                        {item.sortOrder}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                            item.isPublished
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          )}
                        >
                          {item.isPublished ? "Publik" : "Draf"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditProfile(item)}
                            className="rounded-lg p-2 text-[#1565C0] hover:bg-[#EAF3FF]"
                            aria-label="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProfile(item)}
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                            aria-label="Hapus"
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
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#071B35]/8 bg-[#F8FAFC] text-[11px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                <tr>
                  <th className="px-6 py-4">Bidang Usaha</th>
                  <th className="px-6 py-4">Urutan</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#071B35]/6">
                {paginatedFields.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-12 text-center text-sm text-[#64748B]"
                    >
                      Belum ada data bidang usaha.
                    </td>
                  </tr>
                ) : (
                  paginatedFields.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F5F8FD]/60">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-[#071B35]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#64748B]">
                          {item.summary}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-xs text-[#64748B]">
                        {item.sortOrder}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                            item.isPublished
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          )}
                        >
                          {item.isPublished ? "Publik" : "Draf"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditField(item)}
                            className="rounded-lg p-2 text-[#1565C0] hover:bg-[#EAF3FF]"
                            aria-label="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteField(item)}
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                            aria-label="Hapus"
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
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[#071B35]/8 px-6 py-3.5 text-xs text-[#64748B]">
            <span>
              Halaman {safePage} dari {totalPages} ({totalItems} item)
            </span>
            <div className="flex items-center gap-2">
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

      {/* Profile Modal */}
      <Modal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        title={editingProfile ? "Edit Bagian Profil" : "Tambah Bagian Profil"}
      >
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#071B35]">
                Kategori Bagian
              </label>
              <select
                value={profileForm.sectionType}
                onChange={(e) =>
                  setProfileForm((p) => ({
                    ...p,
                    sectionType: e.target.value as ProfileSectionType,
                  }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              >
                {SECTION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {PROFILE_SECTION_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#071B35]">
                Section Key (unik, slug)
              </label>
              <input
                type="text"
                required
                placeholder="tentang-perusahaan"
                value={profileForm.sectionKey}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, sectionKey: e.target.value }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#071B35]">
                Eyebrow
              </label>
              <input
                type="text"
                value={profileForm.eyebrow}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, eyebrow: e.target.value }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#071B35]">
                Urutan Tampil
              </label>
              <input
                type="number"
                value={profileForm.sortOrder}
                onChange={(e) =>
                  setProfileForm((p) => ({
                    ...p,
                    sortOrder: Number(e.target.value) || 0,
                  }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#071B35]">
              Judul
            </label>
            <input
              type="text"
              required
              value={profileForm.title}
              onChange={(e) =>
                setProfileForm((p) => ({
                  ...p,
                  title: e.target.value,
                  sectionKey: editingProfile ? p.sectionKey : slugify(e.target.value),
                }))
              }
              className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#071B35]">
              Konten (gunakan baris baru untuk poin Misi / Nilai)
            </label>
            <textarea
              required
              rows={5}
              value={profileForm.content}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, content: e.target.value }))
              }
              className="w-full rounded-xl border border-[#071B35]/12 px-3 py-2 text-sm"
            />
          </div>

          <ImageUploadField
            label="Gambar Pendukung (Opsional)"
            folder="profile"
            value={profileForm.imageUrl}
            publicId={profileForm.imagePublicId}
            onChange={(url, publicId) =>
              setProfileForm((p) => ({
                ...p,
                imageUrl: url,
                imagePublicId: publicId ?? null,
              }))
            }
          />

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#071B35]">
            <input
              type="checkbox"
              checked={profileForm.isPublished}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, isPublished: e.target.checked }))
              }
              className="h-4 w-4 accent-[#0B3D91]"
            />
            Publikasikan di halaman Profil Bisnis
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setProfileModalOpen(false)}
            >
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Simpan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Business Field Modal */}
      <Modal
        open={fieldModalOpen}
        onClose={() => setFieldModalOpen(false)}
        title={editingField ? "Edit Bidang Usaha" : "Tambah Bidang Usaha"}
      >
        <form onSubmit={handleSaveField} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#071B35]">
              Nama Bidang Usaha
            </label>
            <input
              type="text"
              required
              value={fieldForm.title}
              onChange={(e) =>
                setFieldForm((p) => ({ ...p, title: e.target.value }))
              }
              className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#071B35]">
              Ringkasan Singkat
            </label>
            <input
              type="text"
              required
              value={fieldForm.summary}
              onChange={(e) =>
                setFieldForm((p) => ({ ...p, summary: e.target.value }))
              }
              className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#071B35]">
              Deskripsi Lengkap
            </label>
            <textarea
              required
              rows={4}
              value={fieldForm.description}
              onChange={(e) =>
                setFieldForm((p) => ({ ...p, description: e.target.value }))
              }
              className="w-full rounded-xl border border-[#071B35]/12 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#071B35]">
                Icon
              </label>
              <select
                value={fieldForm.iconName}
                onChange={(e) =>
                  setFieldForm((p) => ({ ...p, iconName: e.target.value }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              >
                {ICON_OPTIONS.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#071B35]">
                Urutan Tampil
              </label>
              <input
                type="number"
                value={fieldForm.sortOrder}
                onChange={(e) =>
                  setFieldForm((p) => ({
                    ...p,
                    sortOrder: Number(e.target.value) || 0,
                  }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              />
            </div>
          </div>

          <ImageUploadField
            label="Gambar Pendukung (Opsional)"
            folder="business-fields"
            value={fieldForm.imageUrl}
            publicId={fieldForm.imagePublicId}
            onChange={(url, publicId) =>
              setFieldForm((p) => ({
                ...p,
                imageUrl: url,
                imagePublicId: publicId ?? null,
              }))
            }
          />

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#071B35]">
            <input
              type="checkbox"
              checked={fieldForm.isPublished}
              onChange={(e) =>
                setFieldForm((p) => ({ ...p, isPublished: e.target.checked }))
              }
              className="h-4 w-4 accent-[#0B3D91]"
            />
            Publikasikan di halaman Profil Bisnis
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setFieldModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Simpan
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

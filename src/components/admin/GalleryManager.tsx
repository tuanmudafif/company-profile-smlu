"use client";

import React, { useMemo, useState } from "react";
import {
  FolderPlus,
  Loader2,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { cn, sanitizeUrl } from "@/lib/utils";
import type { GalleryCategoryDTO, GalleryDTO } from "@/types";

interface GalleryManagerProps {
  initialGalleries: GalleryDTO[];
  initialCategories: GalleryCategoryDTO[];
  fromDatabase: boolean;
}

const PAGE_SIZE = 9;

export function GalleryManager({
  initialGalleries,
  initialCategories,
  fromDatabase,
}: GalleryManagerProps) {
  const { toast } = useToast();
  const [galleries, setGalleries] = useState(initialGalleries);
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("ALL");
  const [page, setPage] = useState(1);

  // Gallery item modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryDTO | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    imageUrl: "",
    imagePublicId: null as string | null,
    categoryId: "",
    sortOrder: 0,
    isFeatured: false,
    isPublished: true,
  });

  // Category modal
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return galleries.filter((g) => {
      const matchCat = catFilter === "ALL" || g.categoryId === catFilter;
      const matchQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        (g.description || "").toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [galleries, search, catFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openCreate = () => {
    setEditing(null);
    setForm({
      title: "",
      description: "",
      imageUrl: "",
      imagePublicId: null,
      categoryId: categories[0]?.id || "",
      sortOrder: galleries.length + 1,
      isFeatured: false,
      isPublished: true,
    });
    setModalOpen(true);
  };

  const openEdit = (item: GalleryDTO) => {
    setEditing(item);
    setForm({
      title: item.title,
      description: item.description || "",
      imageUrl: item.imageUrl,
      imagePublicId: item.imagePublicId,
      categoryId: item.categoryId || "",
      sortOrder: item.sortOrder,
      isFeatured: item.isFeatured,
      isPublished: item.isPublished,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.imageUrl.trim()) {
      toast({
        type: "error",
        title: "Gambar wajib diisi",
        description: "Unggah gambar ke Cloudinary atau masukkan URL yang valid.",
      });
      return;
    }

    setSaving(true);
    try {
      const url = editing
        ? `/api/admin/galleries/${editing.id}`
        : "/api/admin/galleries";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          categoryId: form.categoryId || null,
        }),
      });
      const json = (await res.json()) as { data?: GalleryDTO; error?: string };
      if (!res.ok || !json.data) {
        throw new Error(json.error || "Gagal menyimpan gambar galeri.");
      }

      const saved = json.data;
      setGalleries((prev) =>
        editing
          ? prev.map((g) => (g.id === saved.id ? saved : g))
          : [saved, ...prev]
      );
      setModalOpen(false);
      toast({
        type: "success",
        title: editing ? "Gambar diperbarui" : "Gambar ditambahkan",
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

  const handleDelete = async (item: GalleryDTO) => {
    if (!confirm(`Hapus gambar "${item.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/galleries/${item.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal menghapus.");
      setGalleries((prev) => prev.filter((g) => g.id !== item.id));
      toast({ type: "success", title: "Gambar dihapus" });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal menghapus",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: catName.trim(),
          description: catDesc.trim() || null,
          sortOrder: categories.length + 1,
        }),
      });
      const json = (await res.json()) as {
        data?: GalleryCategoryDTO;
        error?: string;
      };
      if (!res.ok || !json.data) {
        throw new Error(json.error || "Gagal menambahkan kategori.");
      }
      setCategories((prev) => [...prev, json.data!]);
      setCatName("");
      setCatDesc("");
      toast({ type: "success", title: "Kategori ditambahkan" });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal menambah kategori",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCategory = async (cat: GalleryCategoryDTO) => {
    if (!confirm(`Hapus kategori "${cat.name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/categories/${cat.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal menghapus kategori.");
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      if (catFilter === cat.id) setCatFilter("ALL");
      toast({ type: "success", title: "Kategori dihapus" });
    } catch (err) {
      toast({
        type: "error",
        title: "Gagal menghapus kategori",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[#071B35]">
            Manajemen Galeri
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Upload gambar ke Cloudinary, atur kategori, judul, dan status publikasi.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary" onClick={() => setCatModalOpen(true)}>
            <FolderPlus className="h-4 w-4" />
            Kelola Kategori
          </Button>
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Tambah Gambar
          </Button>
        </div>
      </div>

      {!fromDatabase && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Menampilkan galeri template awal karena database belum terhubung.
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col justify-between gap-3 rounded-3xl border border-[#071B35]/8 bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Cari judul atau deskripsi..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="h-10 w-full rounded-full border border-[#071B35]/12 bg-[#F8FAFC] pr-3 pl-9 text-xs focus:border-[#1565C0] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={catFilter}
          onChange={(e) => {
            setCatFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-full border border-[#071B35]/12 bg-[#F8FAFC] px-4 text-xs font-medium text-[#071B35] focus:border-[#1565C0] focus:outline-none"
        >
          <option value="ALL">Semua Kategori ({galleries.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Grid */}
      {paginated.length === 0 ? (
        <div className="rounded-3xl border border-[#071B35]/8 bg-white px-6 py-16 text-center text-sm text-[#64748B]">
          Belum ada gambar yang sesuai filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-[#071B35]/8 bg-white transition-shadow hover:shadow-[0_14px_32px_-16px_rgba(11,61,145,0.2)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF3FF]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sanitizeUrl(item.imageUrl) || "/images/gallery-facility.jpg"}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.isFeatured && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#0B3D91]/90 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur-md">
                    <Star className="h-3 w-3 fill-current" />
                    Unggulan
                  </span>
                )}
                <span
                  className={cn(
                    "absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10.5px] font-semibold backdrop-blur-md",
                    item.isPublished
                      ? "bg-white/90 text-emerald-700"
                      : "bg-white/90 text-slate-600"
                  )}
                >
                  {item.isPublished ? "Publik" : "Draf"}
                </span>
              </div>

              <div className="p-5">
                {item.category && (
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-[#1565C0] uppercase">
                    {item.category.name}
                  </p>
                )}
                <h3 className="mt-1 line-clamp-1 font-display text-base font-semibold text-[#071B35]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                  {item.description || "Tanpa deskripsi."}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[#071B35]/6 pt-3">
                  <span className="text-[11px] text-[#64748B]">
                    Urutan: {item.sortOrder}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="rounded-lg p-2 text-[#1565C0] hover:bg-[#EAF3FF]"
                      aria-label="Edit gambar"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      aria-label="Hapus gambar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between rounded-2xl border border-[#071B35]/8 bg-white px-5 py-3 text-xs text-[#64748B]">
          <span>
            Halaman {safePage} dari {totalPages} ({filtered.length} gambar)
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

      {/* Gallery Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Gambar Galeri" : "Tambah Gambar Galeri"}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <ImageUploadField
            label="File Gambar *"
            folder="gallery"
            value={form.imageUrl}
            publicId={form.imagePublicId}
            onChange={(url, publicId) =>
              setForm((f) => ({
                ...f,
                imageUrl: url,
                imagePublicId: publicId ?? null,
              }))
            }
          />

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#071B35]">
              Judul Gambar *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#071B35]">
              Deskripsi
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              className="w-full rounded-xl border border-[#071B35]/12 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#071B35]">
                Kategori
              </label>
              <select
                value={form.categoryId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, categoryId: e.target.value }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              >
                <option value="">Tanpa Kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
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
                value={form.sortOrder}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    sortOrder: Number(e.target.value) || 0,
                  }))
                }
                className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#071B35]">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) =>
                  setForm((f) => ({ ...f, isPublished: e.target.checked }))
                }
                className="h-4 w-4 accent-[#0B3D91]"
              />
              Publikasikan
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#071B35]">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) =>
                  setForm((f) => ({ ...f, isFeatured: e.target.checked }))
                }
                className="h-4 w-4 accent-[#0B3D91]"
              />
              Tampilkan di Beranda (Unggulan)
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Simpan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Categories Modal */}
      <Modal
        open={catModalOpen}
        onClose={() => setCatModalOpen(false)}
        title="Kelola Kategori Galeri"
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-5">
          <form onSubmit={handleAddCategory} className="space-y-3">
            <input
              type="text"
              required
              placeholder="Nama kategori baru"
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
            />
            <input
              type="text"
              placeholder="Deskripsi singkat (opsional)"
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#071B35]/12 px-3 text-sm"
            />
            <Button type="submit" size="sm" disabled={saving}>
              <Plus className="h-4 w-4" />
              Tambah Kategori
            </Button>
          </form>

          <ul className="divide-y divide-[#071B35]/8 border-t border-[#071B35]/8">
            {categories.length === 0 ? (
              <li className="py-6 text-center text-xs text-[#64748B]">
                Belum ada kategori.
              </li>
            ) : (
              categories.map((cat) => (
                <li
                  key={cat.id}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#071B35]">
                      {cat.name}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {cat.description || cat.slug}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    aria-label="Hapus kategori"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </Modal>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { HomeContentDTO, HomeHighlight } from "@/types";

interface HomeEditorProps {
  initialData: HomeContentDTO;
  fromDatabase: boolean;
}

export function HomeEditor({ initialData, fromDatabase }: HomeEditorProps) {
  const { toast } = useToast();
  const [form, setForm] = useState<HomeContentDTO>(initialData);
  const [saving, setSaving] = useState(false);

  const updateField = <K extends keyof HomeContentDTO>(
    key: K,
    value: HomeContentDTO[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateHighlight = (
    idx: number,
    key: keyof HomeHighlight,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      highlights: prev.highlights.map((item, i) =>
        i === idx ? { ...item, [key]: value } : item
      ),
    }));
  };

  const addHighlight = () => {
    if (form.highlights.length >= 8) return;
    setForm((prev) => ({
      ...prev,
      highlights: [
        ...prev.highlights,
        {
          id: `hl-${Date.now()}`,
          eyebrow: "Highlight",
          title: "Judul Highlight Baru",
          description: "Tambahkan deskripsi singkat di sini.",
          href: "/profil-bisnis",
          ctaLabel: "Selengkapnya",
          imageUrl: "/images/gallery-facility.jpg",
        },
      ],
    }));
  };

  const removeHighlight = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/home", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(json.error || "Gagal menyimpan perubahan Home.");
      }
      toast({
        type: "success",
        title: "Konten Home diperbarui",
        description: "Perubahan sudah diterapkan ke halaman utama publik.",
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

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[#071B35]">
            Konten Halaman Home
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Atur Hero section, pengenalan perusahaan, highlight, dan ajakan penutup.
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Simpan Perubahan
            </>
          )}
        </Button>
      </div>

      {!fromDatabase && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Menampilkan template awal karena database belum terhubung. Hubungkan PostgreSQL untuk menyimpan perubahan secara permanen.
        </div>
      )}

      {/* Hero Section */}
      <section className="space-y-5 rounded-3xl border border-[#071B35]/8 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-[#071B35]">
          1. Hero Section
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Nama Perusahaan
            </label>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none focus:ring-3 focus:ring-[#1565C0]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Label Kecil (Eyebrow)
            </label>
            <input
              type="text"
              value={form.heroEyebrow || ""}
              onChange={(e) => updateField("heroEyebrow", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none focus:ring-3 focus:ring-[#1565C0]/10"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Headline Utama
          </label>
          <input
            type="text"
            value={form.heroHeadline}
            onChange={(e) => updateField("heroHeadline", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none focus:ring-3 focus:ring-[#1565C0]/10"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Deskripsi Singkat Hero
          </label>
          <textarea
            rows={3}
            value={form.heroDescription}
            onChange={(e) => updateField("heroDescription", e.target.value)}
            className="w-full rounded-xl border border-[#071B35]/12 px-3.5 py-2.5 text-sm focus:border-[#1565C0] focus:outline-none focus:ring-3 focus:ring-[#1565C0]/10"
          />
        </div>

        <ImageUploadField
          label="Gambar Latar Hero"
          folder="home"
          value={form.heroImageUrl || ""}
          publicId={form.heroImagePublicId}
          onChange={(url, publicId) => {
            updateField("heroImageUrl", url);
            updateField("heroImagePublicId", publicId ?? null);
          }}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Label Tombol Utama
            </label>
            <input
              type="text"
              value={form.primaryCtaLabel}
              onChange={(e) => updateField("primaryCtaLabel", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Label Tombol Kedua
            </label>
            <input
              type="text"
              value={form.secondaryCtaLabel}
              onChange={(e) => updateField("secondaryCtaLabel", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="space-y-5 rounded-3xl border border-[#071B35]/8 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-[#071B35]">
          2. Company Overview
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Label Kecil (Eyebrow)
            </label>
            <input
              type="text"
              value={form.overviewEyebrow || ""}
              onChange={(e) => updateField("overviewEyebrow", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Judul Pengenalan
            </label>
            <input
              type="text"
              value={form.overviewTitle}
              onChange={(e) => updateField("overviewTitle", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Isi Pengenalan Singkat
          </label>
          <textarea
            rows={4}
            value={form.overviewContent}
            onChange={(e) => updateField("overviewContent", e.target.value)}
            className="w-full rounded-xl border border-[#071B35]/12 px-3.5 py-2.5 text-sm focus:border-[#1565C0] focus:outline-none"
          />
        </div>
        <ImageUploadField
          label="Gambar Pendukung Overview"
          folder="home"
          value={form.overviewImageUrl || ""}
          onChange={(url) => updateField("overviewImageUrl", url)}
        />
      </section>

      {/* Highlights */}
      <section className="space-y-5 rounded-3xl border border-[#071B35]/8 bg-white p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-[#071B35]">
            3. Highlight Section
          </h2>
          <Button
            variant="secondary"
            size="sm"
            onClick={addHighlight}
            disabled={form.highlights.length >= 8}
          >
            <Plus className="h-4 w-4" />
            Tambah Highlight
          </Button>
        </div>

        <div className="space-y-5">
          {form.highlights.map((hl, idx) => (
            <div
              key={hl.id}
              className="space-y-4 rounded-2xl border border-[#071B35]/8 bg-[#F5F8FD] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0B3D91]">
                  Highlight #{idx + 1}
                </span>
                {form.highlights.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeHighlight(idx)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Hapus
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Label kecil (mis. Profil Perusahaan)"
                  value={hl.eyebrow}
                  onChange={(e) => updateHighlight(idx, "eyebrow", e.target.value)}
                  className="h-10 rounded-xl border border-[#071B35]/12 bg-white px-3 text-sm focus:border-[#1565C0] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Judul highlight"
                  value={hl.title}
                  onChange={(e) => updateHighlight(idx, "title", e.target.value)}
                  className="h-10 rounded-xl border border-[#071B35]/12 bg-white px-3 text-sm focus:border-[#1565C0] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Tautan (mis. /profil-bisnis)"
                  value={hl.href}
                  onChange={(e) => updateHighlight(idx, "href", e.target.value)}
                  className="h-10 rounded-xl border border-[#071B35]/12 bg-white px-3 text-sm focus:border-[#1565C0] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Label CTA (mis. Lihat Profil)"
                  value={hl.ctaLabel}
                  onChange={(e) => updateHighlight(idx, "ctaLabel", e.target.value)}
                  className="h-10 rounded-xl border border-[#071B35]/12 bg-white px-3 text-sm focus:border-[#1565C0] focus:outline-none"
                />
              </div>

              <textarea
                rows={2}
                placeholder="Deskripsi singkat"
                value={hl.description}
                onChange={(e) => updateHighlight(idx, "description", e.target.value)}
                className="w-full rounded-xl border border-[#071B35]/12 bg-white px-3 py-2 text-sm focus:border-[#1565C0] focus:outline-none"
              />

              <ImageUploadField
                label="Gambar Highlight"
                folder="home"
                value={hl.imageUrl || ""}
                onChange={(url) => updateHighlight(idx, "imageUrl", url)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="space-y-5 rounded-3xl border border-[#071B35]/8 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-[#071B35]">
          4. Closing CTA
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Label Kecil
            </label>
            <input
              type="text"
              value={form.closingEyebrow || ""}
              onChange={(e) => updateField("closingEyebrow", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Label Tombol CTA
            </label>
            <input
              type="text"
              value={form.closingCtaLabel}
              onChange={(e) => updateField("closingCtaLabel", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Judul Penutup
          </label>
          <input
            type="text"
            value={form.closingTitle}
            onChange={(e) => updateField("closingTitle", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm focus:border-[#1565C0] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Deskripsi Penutup
          </label>
          <textarea
            rows={3}
            value={form.closingDescription}
            onChange={(e) => updateField("closingDescription", e.target.value)}
            className="w-full rounded-xl border border-[#071B35]/12 px-3.5 py-2.5 text-sm focus:border-[#1565C0] focus:outline-none"
          />
        </div>
      </section>
    </form>
  );
}

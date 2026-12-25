"use client";

import React, { useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { CompanySettingDTO } from "@/types";

interface SettingsEditorProps {
  initialData: CompanySettingDTO;
  fromDatabase: boolean;
}

export function SettingsEditor({
  initialData,
  fromDatabase,
}: SettingsEditorProps) {
  const { toast } = useToast();
  const [form, setForm] = useState<CompanySettingDTO>(initialData);
  const [saving, setSaving] = useState(false);

  const update = <K extends keyof CompanySettingDTO>(
    key: K,
    value: CompanySettingDTO[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(json.error || "Gagal menyimpan pengaturan.");
      }
      toast({
        type: "success",
        title: "Pengaturan disimpan",
        description: "Informasi kontak & identitas perusahaan telah diperbarui.",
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
            Pengaturan & Informasi Kontak
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Atur identitas perusahaan, alamat, email, telepon, WhatsApp, dan SEO.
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
              Simpan Pengaturan
            </>
          )}
        </Button>
      </div>

      {!fromDatabase && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Menampilkan pengaturan awal karena database belum terhubung.
        </div>
      )}

      <section className="space-y-5 rounded-3xl border border-[#071B35]/8 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-[#071B35]">
          Identitas Perusahaan
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Nama Perusahaan
            </label>
            <input
              type="text"
              required
              value={form.companyName}
              onChange={(e) => update("companyName", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Tagline Singkat
            </label>
            <input
              type="text"
              value={form.tagline || ""}
              onChange={(e) => update("tagline", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
            />
          </div>
        </div>
        <ImageUploadField
          label="Logo Perusahaan (Opsional — jika kosong menggunakan monogram default)"
          folder="branding"
          value={form.logoUrl || ""}
          onChange={(url) => update("logoUrl", url || null)}
        />
      </section>

      <section className="space-y-5 rounded-3xl border border-[#071B35]/8 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-[#071B35]">
          Kontak & WhatsApp
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Email Resmi Perusahaan
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Nomor Telepon
            </label>
            <input
              type="text"
              required
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Alamat Lengkap Perusahaan
          </label>
          <textarea
            rows={3}
            required
            value={form.address}
            onChange={(e) => update("address", e.target.value)}
            className="w-full rounded-xl border border-[#071B35]/12 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Nomor WhatsApp (kode negara, mis. 6281296618725)
            </label>
            <input
              type="text"
              required
              value={form.whatsappNumber}
              onChange={(e) => update("whatsappNumber", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
              Jam Operasional
            </label>
            <input
              type="text"
              value={form.officeHours || ""}
              onChange={(e) => update("officeHours", e.target.value)}
              className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Pesan Otomatis WhatsApp
          </label>
          <textarea
            rows={2}
            required
            value={form.whatsappMessage}
            onChange={(e) => update("whatsappMessage", e.target.value)}
            className="w-full rounded-xl border border-[#071B35]/12 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            URL Embed Google Maps (HTTPS, opsional)
          </label>
          <input
            type="url"
            value={form.mapsEmbedUrl || ""}
            onChange={(e) => update("mapsEmbedUrl", e.target.value || null)}
            placeholder="https://www.google.com/maps/embed?..."
            className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            Informasi Tambahan Halaman Contact
          </label>
          <textarea
            rows={3}
            value={form.additionalInfo || ""}
            onChange={(e) => update("additionalInfo", e.target.value || null)}
            className="w-full rounded-xl border border-[#071B35]/12 px-3.5 py-2.5 text-sm"
          />
        </div>
      </section>

      <section className="space-y-5 rounded-3xl border border-[#071B35]/8 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-[#071B35]">
          Metadata SEO
        </h2>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            SEO Title
          </label>
          <input
            type="text"
            value={form.seoTitle || ""}
            onChange={(e) => update("seoTitle", e.target.value || null)}
            className="h-11 w-full rounded-xl border border-[#071B35]/12 px-3.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#071B35]">
            SEO Description
          </label>
          <textarea
            rows={3}
            value={form.seoDescription || ""}
            onChange={(e) => update("seoDescription", e.target.value || null)}
            className="w-full rounded-xl border border-[#071B35]/12 px-3.5 py-2.5 text-sm"
          />
        </div>
      </section>
    </form>
  );
}

"use client";

import React, { useRef, useState } from "react";
import { Loader2, Trash2, UploadCloud } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";
import { sanitizeUrl } from "@/lib/utils";

interface ImageUploadFieldProps {
  label: string;
  folder?: string;
  value: string;
  publicId?: string | null;
  onChange: (value: string, publicId?: string | null) => void;
  helperText?: string;
}

export function ImageUploadField({
  label,
  folder = "gallery",
  value,
  onChange,
  helperText = "Format JPG, PNG, WebP, atau AVIF (maks. 5 MB). Diunggah ke Cloudinary.",
}: ImageUploadFieldProps) {
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) {
      toast({
        type: "error",
        title: "Format tidak didukung",
        description: "Gunakan file JPG, PNG, WebP, atau AVIF.",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({
        type: "error",
        title: "Ukuran terlalu besar",
        description: "Ukuran maksimal gambar adalah 5 MB.",
      });
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as {
        url?: string;
        publicId?: string;
        error?: string;
      };

      if (!res.ok || !json.url) {
        throw new Error(json.error || "Gagal mengunggah gambar.");
      }

      onChange(json.url, json.publicId || null);
      toast({
        type: "success",
        title: "Gambar berhasil diunggah",
        description: "URL gambar dari Cloudinary telah diterapkan.",
      });
    } catch (err) {
      toast({
        type: "error",
        title: "Upload gagal",
        description:
          err instanceof Error
            ? err.message
            : "Periksa konfigurasi Cloudinary Anda.",
      });
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const previewUrl = sanitizeUrl(value);

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-semibold tracking-[0.04em] text-[#071B35]">
        {label}
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {previewUrl && (
          <div className="relative h-28 w-44 shrink-0 overflow-hidden rounded-2xl border border-[#071B35]/10 bg-[#EAF3FF]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt={label}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => onChange("", null)}
              aria-label="Hapus gambar"
              className="absolute top-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/90 text-red-600 shadow-sm hover:bg-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#EAF3FF] px-4 text-xs font-semibold text-[#0B3D91] transition-colors hover:bg-[#d8e9ff] disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Mengunggah...
                </>
              ) : (
                <>
                  <UploadCloud className="h-4 w-4" />
                  Upload ke Cloudinary
                </>
              )}
            </button>
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value, null)}
            placeholder="/images/... atau https://res.cloudinary.com/..."
            className="h-10 w-full rounded-xl border border-[#071B35]/12 bg-white px-3.5 text-xs text-[#071B35] placeholder:text-slate-400 focus:border-[#1565C0] focus:outline-none focus:ring-3 focus:ring-[#1565C0]/10"
          />
          <p className="text-[11px] text-[#64748B]">{helperText}</p>
        </div>
      </div>
    </div>
  );
}

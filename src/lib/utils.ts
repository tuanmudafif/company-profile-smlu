import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  const target = normalized || "6281296618725";
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${target}?text=${encoded}`;
}

export function formatDateID(dateInput: string | Date): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatDateTimeID(dateInput: string | Date): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function sanitizeUrl(url: string | null | undefined): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (trimmed.startsWith("/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return "";
  } catch {
    return "";
  }
}

export const DEFAULT_WHATSAPP_NUMBER = "6281296618725";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Halo PT Sarana Mitralindo Utama, saya ingin mengetahui informasi lebih lanjut mengenai perusahaan Anda.";

export const PROFILE_SECTION_LABELS: Record<string, string> = {
  ABOUT: "Tentang Perusahaan",
  HISTORY: "Sejarah Perusahaan",
  VISION: "Visi",
  MISSION: "Misi",
  VALUES: "Nilai Perusahaan",
  ADDITIONAL: "Informasi Tambahan",
};

export const MESSAGE_STATUS_LABELS: Record<string, string> = {
  UNREAD: "Belum Dibaca",
  READ: "Dibaca",
  REPLIED: "Dibalas",
  ARCHIVED: "Diarsipkan",
};

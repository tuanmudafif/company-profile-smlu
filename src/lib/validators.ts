import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .nullable()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("/")) return true;
      try {
        const u = new URL(val);
        return u.protocol === "https:" || u.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "URL gambar harus berupa path lokal (/...) atau URL http/https yang valid." }
  );

export const loginSchema = z.object({
  email: z.string().trim().email("Format email tidak valid."),
  password: z.string().min(6, "Password minimal 6 karakter."),
});

export const highlightItemSchema = z.object({
  id: z.string().min(1),
  eyebrow: z.string().trim().min(1, "Label kategori wajib diisi.").max(60),
  title: z.string().trim().min(2, "Judul highlight wajib diisi.").max(120),
  description: z.string().trim().min(5, "Deskripsi highlight wajib diisi.").max(400),
  href: z.string().trim().min(1).max(200),
  ctaLabel: z.string().trim().min(1).max(60),
  imageUrl: optionalUrl,
});

export const homeContentSchema = z.object({
  companyName: z.string().trim().min(2, "Nama perusahaan wajib diisi.").max(120),
  heroEyebrow: z.string().trim().max(80).optional().nullable(),
  heroHeadline: z.string().trim().min(4, "Headline wajib diisi.").max(180),
  heroDescription: z.string().trim().min(10, "Deskripsi hero minimal 10 karakter.").max(800),
  heroImageUrl: optionalUrl,
  heroImagePublicId: z.string().trim().max(255).optional().nullable(),
  primaryCtaLabel: z.string().trim().min(2).max(60),
  secondaryCtaLabel: z.string().trim().min(2).max(60),
  overviewEyebrow: z.string().trim().max(80).optional().nullable(),
  overviewTitle: z.string().trim().min(4, "Judul pengenalan wajib diisi.").max(180),
  overviewContent: z.string().trim().min(10, "Konten pengenalan minimal 10 karakter.").max(3000),
  overviewImageUrl: optionalUrl,
  highlights: z.array(highlightItemSchema).max(8),
  closingEyebrow: z.string().trim().max(80).optional().nullable(),
  closingTitle: z.string().trim().min(4).max(180),
  closingDescription: z.string().trim().min(10).max(800),
  closingCtaLabel: z.string().trim().min(2).max(60),
});

export const companyProfileSchema = z.object({
  sectionKey: z
    .string()
    .trim()
    .min(2, "Section key wajib diisi.")
    .max(60)
    .regex(/^[a-z0-9-]+$/, "Gunakan huruf kecil, angka, dan tanda hubung (-)."),
  sectionType: z.enum([
    "ABOUT",
    "HISTORY",
    "VISION",
    "MISSION",
    "VALUES",
    "ADDITIONAL",
  ]),
  eyebrow: z.string().trim().max(80).optional().nullable(),
  title: z.string().trim().min(2, "Judul wajib diisi.").max(180),
  content: z.string().trim().min(5, "Konten wajib diisi.").max(10000),
  imageUrl: optionalUrl,
  imagePublicId: z.string().trim().max(255).optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

export const businessFieldSchema = z.object({
  title: z.string().trim().min(2, "Nama bidang usaha wajib diisi.").max(140),
  summary: z.string().trim().min(5, "Ringkasan wajib diisi.").max(300),
  description: z.string().trim().min(10, "Deskripsi lengkap wajib diisi.").max(3000),
  iconName: z.string().trim().max(40).optional().nullable(),
  imageUrl: optionalUrl,
  imagePublicId: z.string().trim().max(255).optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

export const galleryCategorySchema = z.object({
  name: z.string().trim().min(2, "Nama kategori wajib diisi.").max(80),
  slug: z
    .string()
    .trim()
    .max(80)
    .optional(),
  description: z.string().trim().max(300).optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(2, "Judul gambar wajib diisi.").max(140),
  description: z.string().trim().max(1000).optional().nullable(),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Gambar wajib diunggah atau diisi URL-nya.")
    .refine(
      (val) => {
        if (val.startsWith("/")) return true;
        try {
          const u = new URL(val);
          return u.protocol === "https:" || u.protocol === "http:";
        } catch {
          return false;
        }
      },
      { message: "URL gambar tidak valid." }
    ),
  imagePublicId: z.string().trim().max(255).optional().nullable(),
  categoryId: z.string().trim().optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
});

export const contactMessageSchema = z.object({
  fullName: z.string().trim().min(2, "Nama lengkap minimal 2 karakter.").max(120),
  email: z.string().trim().email("Format email tidak valid.").max(160),
  phone: z
    .string()
    .trim()
    .min(7, "Nomor telepon minimal 7 digit.")
    .max(25)
    .regex(/^[0-9+\-\s()]+$/, "Nomor telepon mengandung karakter tidak valid."),
  subject: z.string().trim().min(3, "Subjek minimal 3 karakter.").max(160),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter.").max(4000),
});

export const messageStatusUpdateSchema = z.object({
  status: z.enum(["UNREAD", "READ", "REPLIED", "ARCHIVED"]),
  notes: z.string().trim().max(1000).optional().nullable(),
});

export const companySettingsSchema = z.object({
  companyName: z.string().trim().min(2, "Nama perusahaan wajib diisi.").max(120),
  tagline: z.string().trim().max(200).optional().nullable(),
  address: z.string().trim().min(5, "Alamat perusahaan wajib diisi.").max(600),
  phone: z.string().trim().min(6, "Nomor telepon wajib diisi.").max(40),
  email: z.string().trim().email("Format email perusahaan tidak valid.").max(160),
  whatsappNumber: z
    .string()
    .trim()
    .min(8, "Nomor WhatsApp minimal 8 digit.")
    .max(25)
    .regex(/^[0-9+\-\s]+$/, "Nomor WhatsApp tidak valid."),
  whatsappMessage: z.string().trim().min(5, "Pesan WhatsApp otomatis wajib diisi.").max(500),
  officeHours: z.string().trim().max(200).optional().nullable(),
  mapsEmbedUrl: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .nullable()
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const u = new URL(val);
          return u.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "URL embed peta harus menggunakan HTTPS." }
    ),
  additionalInfo: z.string().trim().max(2000).optional().nullable(),
  logoUrl: optionalUrl,
  seoTitle: z.string().trim().max(120).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
});

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

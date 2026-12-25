# PT SARANA MITRALINDO UTAMA — Website Company Profile & CMS

Website Company Profile modern dengan desain Apple-inspired (dominan biru dan putih), animasi halus berbasis Framer Motion, serta sistem Content Management System (CMS) Admin penuh berbasis **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **PostgreSQL**, **Prisma ORM**, **Auth.js**, **Cloudinary**, dan **Resend**.

## Fitur Utama

### Halaman Publik
- **Home (`/`)**: Hero full-viewport dengan parallax halus, Company Overview, Highlight editorial yang dikelola admin, preview galeri unggulan, dan Closing CTA.
- **Profil Bisnis (`/profil-bisnis`)**: Tentang Perusahaan, Sejarah Perusahaan, Visi & Misi, Bidang Usaha, Nilai Perusahaan, dan Informasi Tambahan (layout editorial modern).
- **Galeri (`/galeri`)**: Grid dokumentasi responsif, filter kategori dengan transisi halus, lazy loading, dan lightbox fullscreen dengan navigasi keyboard.
- **Contact (`/contact`)**: Informasi kontak resmi, formulir pesan tervalidasi Zod + notifikasi Resend email & penyimpanan database, serta tombol **Direct WhatsApp** (juga tersedia sebagai floating button di kanan bawah).

### Dashboard Admin CMS
- **Login (`/admin/login`)**: Autentikasi aman dengan Auth.js (Credentials + bcryptjs). Tidak ada registrasi publik.
- **Overview (`/admin/dashboard`)**: Statistik galeri, profil bisnis, bidang usaha, pesan masuk, dan aktivitas terbaru.
- **Konten Home (`/admin/dashboard/home`)**: Edit Hero, Overview, Highlight dinamis, dan Closing CTA.
- **Profil Bisnis (`/admin/dashboard/profil`)**: CRUD lengkap untuk bagian profil & bidang usaha dengan pencarian, filter, pagination, dan upload gambar.
- **Galeri (`/admin/dashboard/galeri`)**: Upload gambar ke Cloudinary, edit judul/deskripsi/kategori, kelola kategori, status publikasi & unggulan.
- **Pesan Masuk (`/admin/dashboard/contact`)**: Baca pesan masuk, ubah status (Belum Dibaca / Dibaca / Dibalas / Diarsipkan), catatan internal, dan balas cepat via Email / WhatsApp.
- **Pengaturan (`/admin/dashboard/settings`)**: Nama perusahaan, alamat, telepon, email, WhatsApp, jam operasional, embed peta, logo, dan SEO metadata.

## Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Konfigurasi Environment Variables
Salin `.env.example` menjadi `.env` dan isi nilainya:
```bash
cp .env.example .env
```

Minimal yang dibutuhkan untuk fitur penuh:
- `DATABASE_URL` (PostgreSQL)
- `AUTH_SECRET` (acak 32+ byte, contoh: `openssl rand -base64 32`)
- `ADMIN_EMAIL` & `ADMIN_PASSWORD` (minimal 10 karakter — digunakan sekali saat seed untuk membuat akun admin pertama)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (untuk upload gambar persisten)
- `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (untuk notifikasi email contact form)

### 3. Generate Prisma Client, Migrasi & Seed Database
```bash
npx prisma generate
npx prisma migrate dev --name init
npx tsx prisma/seed.ts
```

> **Catatan keamanan:** Tidak ada password admin default yang di-hardcode. Akun admin pertama hanya dibuat jika `ADMIN_EMAIL` dan `ADMIN_PASSWORD` diisi pada `.env` saat menjalankan `prisma/seed.ts`.

### 4. Jalankan Development Server
```bash
npm run dev
```

### 5. Build untuk Production
```bash
npm run build
npm run start
```

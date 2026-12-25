import {
  DEFAULT_WHATSAPP_MESSAGE,
  DEFAULT_WHATSAPP_NUMBER,
} from "@/lib/utils";
import type {
  BusinessFieldDTO,
  CompanyProfileDTO,
  CompanySettingDTO,
  GalleryCategoryDTO,
  GalleryDTO,
  HomeContentDTO,
} from "@/types";

const NOW_ISO = "2026-01-01T00:00:00.000Z";

export const DEFAULT_HOME_CONTENT: HomeContentDTO = {
  id: "default",
  companyName: "PT SARANA MITRALINDO UTAMA",
  heroEyebrow: "Profil Resmi Perusahaan",
  heroHeadline: "Membangun Kemitraan Strategis dengan Standar Profesional.",
  heroDescription:
    "Selamat datang di halaman resmi PT SARANA MITRALINDO UTAMA. Informasi lengkap mengenai profil, bidang usaha, dan dokumentasi kegiatan dapat dikelola secara dinamis melalui Dashboard Admin.",
  heroImageUrl: "/images/hero-corporate.jpg",
  heroImagePublicId: null,
  primaryCtaLabel: "Pelajari Lebih Lanjut",
  secondaryCtaLabel: "Hubungi Kami",
  overviewEyebrow: "Tentang Perusahaan",
  overviewTitle: "Dirancang untuk kejelasan, kepercayaan, dan kolaborasi jangka panjang.",
  overviewContent:
    "Bagian pengenalan singkat ini merupakan konten awal yang dapat diperbarui kapan saja oleh administrator melalui sistem manajemen konten (CMS). Sampaikan gambaran umum, fokus layanan, serta keunggulan utama PT SARANA MITRALINDO UTAMA secara ringkas dan profesional di sini.",
  overviewImageUrl: "/images/about-office.jpg",
  highlights: [
    {
      id: "hl-profil",
      eyebrow: "Profil Perusahaan",
      title: "Identitas, Sejarah & Tata Nilai",
      description:
        "Mengenal latar belakang, visi, misi, serta nilai-nilai yang menjadi landasan perusahaan.",
      href: "/profil-bisnis",
      ctaLabel: "Lihat Profil",
      imageUrl: "/images/about-office.jpg",
    },
    {
      id: "hl-bidang",
      eyebrow: "Bidang Usaha",
      title: "Lini Layanan & Fokus Operasional",
      description:
        "Ringkasan bidang usaha dan kapabilitas utama perusahaan yang dikelola secara dinamis.",
      href: "/profil-bisnis#bidang-usaha",
      ctaLabel: "Telusuri Layanan",
      imageUrl: "/images/gallery-strategy.jpg",
    },
    {
      id: "hl-galeri",
      eyebrow: "Dokumentasi Manufaktur",
      title: "Lini Produksi & Fasilitas Pabrik",
      description:
        "Kumpulan dokumentasi proses manufaktur, kontrol kualitas, otomasi perakitan, serta fasilitas produksi perusahaan.",
      href: "/galeri",
      ctaLabel: "Buka Dokumentasi",
      imageUrl: "/images/mfg-production-line.jpg",
    },
    {
      id: "hl-kontak",
      eyebrow: "Informasi Kontak",
      title: "Terhubung Langsung dengan Tim Kami",
      description:
        "Saluran komunikasi resmi melalui formulir pesan dan layanan WhatsApp untuk kebutuhan bisnis Anda.",
      href: "/contact",
      ctaLabel: "Hubungi Kami",
      imageUrl: "/images/gallery-infrastructure.jpg",
    },
  ],
  closingEyebrow: "Mulai Percakapan",
  closingTitle: "Siap berdiskusi mengenai kebutuhan kemitraan Anda?",
  closingDescription:
    "Hubungi tim PT SARANA MITRALINDO UTAMA untuk mendapatkan informasi resmi lebih lanjut atau menjadwalkan komunikasi bisnis.",
  closingCtaLabel: "Hubungi Kami",
  updatedAt: NOW_ISO,
};

export const DEFAULT_COMPANY_SETTINGS: CompanySettingDTO = {
  id: "default",
  companyName: "PT SARANA MITRALINDO UTAMA",
  tagline: "Profesionalisme dalam setiap kemitraan.",
  address: "Alamat kantor perusahaan belum dikonfigurasi. Silakan perbarui melalui Dashboard Admin.",
  phone: "+62 812 9661 8725",
  email: "Perbarui email resmi melalui Dashboard Admin",
  whatsappNumber: DEFAULT_WHATSAPP_NUMBER,
  whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
  officeHours: "Senin – Jumat, jam operasional dapat diperbarui melalui Dashboard Admin",
  mapsEmbedUrl: null,
  additionalInfo:
    "Informasi tambahan seperti nomor telepon kantor alternatif, tautan lokasi, atau catatan korespondensi dapat ditambahkan melalui menu Pengaturan di Dashboard Admin.",
  logoUrl: null,
  seoTitle: "PT SARANA MITRALINDO UTAMA — Profil Perusahaan Resmi",
  seoDescription:
    "Website resmi company profile PT SARANA MITRALINDO UTAMA. Temukan informasi profil bisnis, galeri dokumentasi, dan saluran kontak resmi perusahaan.",
  updatedAt: NOW_ISO,
};

export const DEFAULT_COMPANY_PROFILES: CompanyProfileDTO[] = [
  {
    id: "tpl-about",
    sectionKey: "tentang-perusahaan",
    sectionType: "ABOUT",
    eyebrow: "Tentang Perusahaan",
    title: "Gambaran Umum PT SARANA MITRALINDO UTAMA",
    content:
      "Konten Tentang Perusahaan ini merupakan placeholder awal yang dapat diubah melalui Dashboard Admin (/admin/dashboard/profil). Silakan lengkapi ringkasan resmi mengenai identitas, struktur, dan komitmen layanan perusahaan Anda di sini.",
    imageUrl: "/images/about-office.jpg",
    imagePublicId: null,
    sortOrder: 1,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "tpl-history",
    sectionKey: "sejarah-perusahaan",
    sectionType: "HISTORY",
    eyebrow: "Sejarah Perusahaan",
    title: "Perjalanan & Tonggak Perkembangan",
    content:
      "Informasi sejarah resmi perusahaan belum diisi. Administrator dapat menambahkan kronologi pendirian, perkembangan organisasi, dan pencapaian penting melalui menu Profil Bisnis di Dashboard Admin.",
    imageUrl: "/images/gallery-atrium.jpg",
    imagePublicId: null,
    sortOrder: 2,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "tpl-vision",
    sectionKey: "visi-perusahaan",
    sectionType: "VISION",
    eyebrow: "Visi",
    title: "Arah Jangka Panjang Perusahaan",
    content:
      "Silakan perbarui rumusan Visi resmi PT SARANA MITRALINDO UTAMA melalui Dashboard Admin agar mencerminkan aspirasi dan tujuan strategis perusahaan Anda.",
    imageUrl: null,
    imagePublicId: null,
    sortOrder: 3,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "tpl-mission",
    sectionKey: "misi-perusahaan",
    sectionType: "MISSION",
    eyebrow: "Misi",
    title: "Komitmen & Langkah Strategis",
    content:
      "Silakan perbarui poin-poin Misi resmi perusahaan melalui Dashboard Admin. Pisahkan setiap poin dengan baris baru agar tampil rapi pada halaman publik.",
    imageUrl: null,
    imagePublicId: null,
    sortOrder: 4,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "tpl-values",
    sectionKey: "nilai-perusahaan",
    sectionType: "VALUES",
    eyebrow: "Nilai Perusahaan",
    title: "Prinsip Kerja & Budaya Organisasi",
    content:
      "Integritas — Menjaga transparansi dan etika profesional dalam setiap proses.\nKolaborasi — Membangun sinergi berkelanjutan bersama mitra dan pemangku kepentingan.\nKualitas — Mengutamakan ketepatan, kerapian, dan standar kerja yang terukur.",
    imageUrl: "/images/gallery-strategy.jpg",
    imagePublicId: null,
    sortOrder: 5,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "tpl-additional",
    sectionKey: "informasi-tambahan",
    sectionType: "ADDITIONAL",
    eyebrow: "Informasi Tambahan",
    title: "Catatan Legalitas & Kebijakan Perusahaan",
    content:
      "Bagian ini dapat digunakan oleh administrator untuk menambahkan informasi tambahan seperti lingkup wilayah layanan, sertifikasi, atau keterangan resmi lainnya sesuai dokumen perusahaan.",
    imageUrl: null,
    imagePublicId: null,
    sortOrder: 6,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
];

export const DEFAULT_BUSINESS_FIELDS: BusinessFieldDTO[] = [
  {
    id: "tpl-bf-1",
    title: "Bidang Usaha Utama (Dapat Diperbarui)",
    summary: "Placeholder lini usaha pertama — sesuaikan nama dan ringkasan melalui Dashboard Admin.",
    description:
      "Tambahkan penjelasan resmi mengenai cakupan layanan, sektor yang dilayani, serta keunggulan operasional perusahaan Anda melalui menu Profil Bisnis pada Dashboard Admin.",
    iconName: "Building2",
    imageUrl: "/images/gallery-facility.jpg",
    imagePublicId: null,
    sortOrder: 1,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "tpl-bf-2",
    title: "Lini Layanan Pendukung (Dapat Diperbarui)",
    summary: "Placeholder lini usaha kedua — tambahkan atau hapus item sesuai kebutuhan.",
    description:
      "Setiap bidang usaha dapat dilengkapi foto dokumentasi melalui Cloudinary dan dikelola penuh oleh administrator tanpa mengubah kode website.",
    iconName: "Layers",
    imageUrl: "/images/gallery-infrastructure.jpg",
    imagePublicId: null,
    sortOrder: 2,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
];

export const DEFAULT_GALLERY_CATEGORIES: GalleryCategoryDTO[] = [
  {
    id: "cat-lini-produksi",
    name: "Lini Produksi",
    slug: "lini-produksi",
    description: "Dokumentasi proses manufaktur, permesinan presisi, dan lini produksi utama.",
    sortOrder: 1,
    galleryCount: 2,
  },
  {
    id: "cat-kontrol-kualitas",
    name: "Kontrol Kualitas",
    slug: "kontrol-kualitas",
    description: "Dokumentasi inspeksi mutu, metrologi, dan pengujian presisi komponen.",
    sortOrder: 2,
    galleryCount: 1,
  },
  {
    id: "cat-otomasi-perakitan",
    name: "Otomasi & Perakitan",
    slug: "otomasi-perakitan",
    description: "Dokumentasi sistem perakitan terpadu dan otomasi lini manufaktur.",
    sortOrder: 3,
    galleryCount: 1,
  },
  {
    id: "cat-fasilitas-logistik",
    name: "Fasilitas & Logistik",
    slug: "fasilitas-logistik",
    description: "Dokumentasi fasilitas pabrik, area penyimpanan, dan kesiapan distribusi.",
    sortOrder: 4,
    galleryCount: 2,
  },
];

export const DEFAULT_GALLERIES: GalleryDTO[] = [
  {
    id: "gal-1",
    title: "Lini Permesinan & Produksi Presisi",
    description:
      "Dokumentasi area permesinan CNC dan lini produksi utama. Dapat diganti dengan foto proses produksi resmi melalui Dashboard Admin.",
    imageUrl: "/images/mfg-production-line.jpg",
    imagePublicId: null,
    categoryId: "cat-lini-produksi",
    category: { id: "cat-lini-produksi", name: "Lini Produksi", slug: "lini-produksi" },
    sortOrder: 1,
    isFeatured: true,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "gal-2",
    title: "Inspeksi Mutu & Metrologi Presisi",
    description:
      "Dokumentasi stasiun kontrol kualitas (QC) untuk memastikan kesesuaian dimensi dan standar komponen manufaktur.",
    imageUrl: "/images/mfg-quality-control.jpg",
    imagePublicId: null,
    categoryId: "cat-kontrol-kualitas",
    category: { id: "cat-kontrol-kualitas", name: "Kontrol Kualitas", slug: "kontrol-kualitas" },
    sortOrder: 2,
    isFeatured: true,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "gal-3",
    title: "Otomasi & Lini Perakitan Terpadu",
    description:
      "Dokumentasi unit perakitan otomatis dan integrasi sistem manufaktur modern pada area produksi.",
    imageUrl: "/images/mfg-assembly-automation.jpg",
    imagePublicId: null,
    categoryId: "cat-otomasi-perakitan",
    category: { id: "cat-otomasi-perakitan", name: "Otomasi & Perakitan", slug: "otomasi-perakitan" },
    sortOrder: 3,
    isFeatured: true,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "gal-4",
    title: "Gudang Material & Area Distribusi",
    description:
      "Dokumentasi tata kelola penyimpanan material dan kesiapan pengiriman hasil produksi menuju mitra industri.",
    imageUrl: "/images/mfg-logistics-facility.jpg",
    imagePublicId: null,
    categoryId: "cat-fasilitas-logistik",
    category: { id: "cat-fasilitas-logistik", name: "Fasilitas & Logistik", slug: "fasilitas-logistik" },
    sortOrder: 4,
    isFeatured: false,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "gal-5",
    title: "Fasilitas Produksi & Utilitas Pabrik",
    description:
      "Dokumentasi fasilitas utama dan infrastruktur pendukung operasional manufaktur. Administrator dapat mengedit atau menghapus item ini.",
    imageUrl: "/images/gallery-facility.jpg",
    imagePublicId: null,
    categoryId: "cat-lini-produksi",
    category: { id: "cat-lini-produksi", name: "Lini Produksi", slug: "lini-produksi" },
    sortOrder: 5,
    isFeatured: false,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: "gal-6",
    title: "Infrastruktur Kawasan Industri",
    description:
      "Perspektif eksterior fasilitas manufaktur dan akses logistik. Dapat diperbarui dengan dokumentasi pabrik resmi.",
    imageUrl: "/images/gallery-infrastructure.jpg",
    imagePublicId: null,
    categoryId: "cat-fasilitas-logistik",
    category: { id: "cat-fasilitas-logistik", name: "Fasilitas & Logistik", slug: "fasilitas-logistik" },
    sortOrder: 6,
    isFeatured: false,
    isPublished: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
];

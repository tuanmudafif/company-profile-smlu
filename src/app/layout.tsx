import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/ToastProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PT SARANA MITRALINDO UTAMA — Profil Perusahaan Resmi",
    template: "%s | PT SARANA MITRALINDO UTAMA",
  },
  description:
    "Website company profile resmi PT SARANA MITRALINDO UTAMA. Informasi profil bisnis, galeri dokumentasi, dan layanan komunikasi perusahaan.",
  keywords: [
    "PT Sarana Mitralindo Utama",
    "Sarana Mitralindo Utama",
    "Company Profile",
    "Profil Perusahaan",
  ],
  openGraph: {
    title: "PT SARANA MITRALINDO UTAMA",
    description:
      "Website resmi PT SARANA MITRALINDO UTAMA dengan informasi profil bisnis, galeri dokumentasi, dan kontak resmi.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-[#071B35] antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

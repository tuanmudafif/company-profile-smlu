import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { CompanySettingDTO } from "@/types";

interface FooterProps {
  settings: CompanySettingDTO;
}

export function Footer({ settings }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage
  );
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#071B35]/8 bg-[#F5F8FD] text-[#071B35]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo
              variant="dark"
              logoUrl={settings.logoUrl}
              companyName={settings.companyName}
            />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#64748B]">
              {settings.tagline ||
                "Profil resmi perusahaan PT SARANA MITRALINDO UTAMA."}
            </p>
            <div className="mt-6">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B3D91] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#1565C0]"
              >
                Hubungi via WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#071B35]/60 uppercase">
              Navigasi
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/profil-bisnis", label: "Profil Bisnis" },
                { href: "/galeri", label: "Galeri" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#475569] transition-colors hover:text-[#0B3D91]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#071B35]/60 uppercase">
              Kontak Resmi
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#475569]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1565C0]" />
                <span className="leading-relaxed">{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#1565C0]" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#1565C0]" />
                <span className="break-all">{settings.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#071B35]/8 pt-8 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            © {year} {settings.companyName}. Hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/contact"
              className="transition-colors hover:text-[#0B3D91]"
            >
              Formulir Kontak
            </Link>
            <Link
              href="/admin/login"
              className="text-[#64748B]/70 transition-colors hover:text-[#0B3D91]"
            >
              Portal Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

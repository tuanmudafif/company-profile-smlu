import React from "react";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getCompanySettings } from "@/lib/data";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageEntrance, Reveal } from "@/components/ui/Motion";
import { buildWhatsAppUrl, sanitizeUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hubungi PT SARANA MITRALINDO UTAMA melalui formulir kontak resmi, email, telepon, atau WhatsApp.",
};

export default async function ContactPage() {
  const { data: settings } = await getCompanySettings();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage
  );
  const safeMapUrl = sanitizeUrl(settings.mapsEmbedUrl);

  return (
    <div className="bg-white pt-[72px]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EAF3FF]/65 via-[#F5F8FD] to-white pt-20 pb-14 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <PageEntrance className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
              Contact
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071B35]">
              Mari terhubung dengan kami.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-[#64748B]">
              Tim {settings.companyName} siap menerima pertanyaan, korespondensi
              resmi, dan kebutuhan kemitraan bisnis Anda.
            </p>
          </PageEntrance>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-12 pb-28 sm:py-16 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Contact Details */}
            <Reveal className="lg:col-span-5 space-y-9">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                  Informasi Perusahaan
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#071B35]">
                  {settings.companyName}
                </h2>
              </div>

              <div className="divide-y divide-[#071B35]/10 border-y border-[#071B35]/10">
                <div className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] text-[#64748B] uppercase">
                      Alamat
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#071B35]">
                      {settings.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] text-[#64748B] uppercase">
                      Telepon
                    </p>
                    <p className="mt-1 text-[15px] text-[#071B35]">
                      {settings.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.1em] text-[#64748B] uppercase">
                      Email
                    </p>
                    <p className="mt-1 break-all text-[15px] text-[#071B35]">
                      {settings.email}
                    </p>
                  </div>
                </div>

                {settings.officeHours && (
                  <div className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.1em] text-[#64748B] uppercase">
                        Jam Operasional
                      </p>
                      <p className="mt-1 text-[15px] text-[#071B35]">
                        {settings.officeHours}
                      </p>
                    </div>
                  </div>
                )}

                {settings.additionalInfo && (
                  <div className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
                      <Info className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.1em] text-[#64748B] uppercase">
                        Informasi Tambahan
                      </p>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#475569]">
                        {settings.additionalInfo}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp Card */}
              <div className="rounded-[28px] bg-gradient-to-br from-[#071B35] to-[#0B3D91] p-7 text-white apple-shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#BFDBFE] uppercase">
                      Respon Cepat
                    </p>
                    <h3 className="font-display text-lg font-semibold">
                      Direct WhatsApp
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#E2E8F0]">
                  Terhubung langsung dengan tim kami melalui WhatsApp untuk
                  mendapatkan informasi lebih lanjut mengenai perusahaan.
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#071B35] transition-colors hover:bg-[#EAF3FF]"
                >
                  Hubungi via WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>

          {safeMapUrl && (
            <Reveal className="mt-16 overflow-hidden rounded-[32px] border border-[#071B35]/8 apple-shadow-soft">
              <iframe
                src={safeMapUrl}
                title={`Lokasi ${settings.companyName}`}
                className="h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}

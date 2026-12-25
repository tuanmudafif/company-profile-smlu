"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Compass,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { PageEntrance, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Motion";
import { buttonStyles } from "@/components/ui/Button";
import { sanitizeUrl } from "@/lib/utils";
import type { BusinessFieldDTO, CompanyProfileDTO } from "@/types";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Layers,
  Briefcase,
  Compass,
  ShieldCheck,
  Globe2,
  Target,
  Sparkles,
};

interface ProfileViewProps {
  profiles: CompanyProfileDTO[];
  businessFields: BusinessFieldDTO[];
  companyName: string;
}

export function ProfileView({
  profiles,
  businessFields,
  companyName,
}: ProfileViewProps) {
  const aboutSections = profiles.filter((p) => p.sectionType === "ABOUT");
  const historySections = profiles.filter((p) => p.sectionType === "HISTORY");
  const visionSections = profiles.filter((p) => p.sectionType === "VISION");
  const missionSections = profiles.filter((p) => p.sectionType === "MISSION");
  const valueSections = profiles.filter((p) => p.sectionType === "VALUES");
  const additionalSections = profiles.filter(
    (p) => p.sectionType === "ADDITIONAL"
  );

  return (
    <div className="bg-white pt-[72px]">
      {/* Editorial Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF]/65 via-[#F5F8FD] to-white pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <PageEntrance className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
              Profil Bisnis
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071B35]">
              {companyName}
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-[#64748B]">
              Mengenal identitas, arah strategis, bidang usaha, dan tata nilai
              yang membentuk landasan profesional perusahaan.
            </p>
          </PageEntrance>
        </div>
      </section>

      {/* About Us */}
      {aboutSections.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-20">
            {aboutSections.map((section) => {
              const imgUrl = sanitizeUrl(section.imageUrl);
              return (
                <div
                  key={section.id}
                  className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
                >
                  <Reveal className={imgUrl ? "lg:col-span-5" : "lg:col-span-8"}>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                      {section.eyebrow || "Tentang Perusahaan"}
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.65rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#071B35]">
                      {section.title}
                    </h2>
                    <div className="mt-6 space-y-4 text-[16px] leading-[1.8] text-[#475569] whitespace-pre-line">
                      {section.content}
                    </div>
                  </Reveal>
                  {imgUrl && (
                    <Reveal delay={0.12} className="lg:col-span-7">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-[#EAF3FF] apple-shadow">
                        <Image
                          src={imgUrl}
                          alt={section.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover"
                        />
                      </div>
                    </Reveal>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* History */}
      {historySections.length > 0 && (
        <section className="bg-[#F5F8FD] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-20">
            {historySections.map((section) => {
              const imgUrl = sanitizeUrl(section.imageUrl);
              return (
                <div
                  key={section.id}
                  className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
                >
                  {imgUrl && (
                    <Reveal className="order-2 lg:order-1 lg:col-span-6">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-white apple-shadow-soft">
                        <Image
                          src={imgUrl}
                          alt={section.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </Reveal>
                  )}
                  <Reveal
                    delay={0.1}
                    className={
                      imgUrl
                        ? "order-1 lg:order-2 lg:col-span-6"
                        : "lg:col-span-9"
                    }
                  >
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                      {section.eyebrow || "Sejarah Perusahaan"}
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.65rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#071B35]">
                      {section.title}
                    </h2>
                    <div className="mt-6 space-y-4 text-[16px] leading-[1.8] text-[#475569] whitespace-pre-line">
                      {section.content}
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Vision & Mission */}
      {(visionSections.length > 0 || missionSections.length > 0) && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              {visionSections.map((v) => (
                <Reveal
                  key={v.id}
                  className="flex flex-col justify-between rounded-[32px] bg-[#071B35] p-8 text-white apple-shadow sm:p-12"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#93C5FD] uppercase">
                      {v.eyebrow || "Visi"}
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold leading-[1.2] tracking-[-0.025em]">
                      {v.title}
                    </h2>
                    <p className="mt-6 text-[16px] leading-[1.8] text-[#E2E8F0] whitespace-pre-line">
                      {v.content}
                    </p>
                  </div>
                </Reveal>
              ))}

              {missionSections.map((m) => {
                const lines = m.content
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean);
                return (
                  <Reveal
                    key={m.id}
                    delay={0.1}
                    className="flex flex-col justify-between rounded-[32px] bg-[#EAF3FF]/65 p-8 text-[#071B35] sm:p-12"
                  >
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] text-[#1565C0] uppercase">
                        {m.eyebrow || "Misi"}
                      </p>
                      <h2 className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold leading-[1.2] tracking-[-0.025em]">
                        {m.title}
                      </h2>
                      <ul className="mt-6 space-y-4">
                        {lines.map((line, i) => (
                          <li
                            key={`${m.id}-${i}`}
                            className="flex items-start gap-4 text-[15.5px] leading-[1.7] text-[#334155]"
                          >
                            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B3D91] text-xs font-semibold text-white">
                              {i + 1}
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Business Fields */}
      {businessFields.length > 0 && (
        <section
          id="bidang-usaha"
          className="scroll-mt-24 bg-[#F5F8FD] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                Bidang Usaha
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071B35]">
                Fokus layanan & kapabilitas perusahaan.
              </h2>
            </Reveal>

            <div className="mt-14 space-y-12">
              {businessFields.map((field, index) => {
                const Icon =
                  (field.iconName && ICON_MAP[field.iconName]) || Building2;
                const imgUrl = sanitizeUrl(field.imageUrl);
                const isEven = index % 2 === 0;
                return (
                  <Reveal
                    key={field.id}
                    className="grid grid-cols-1 items-center gap-8 border-t border-[#071B35]/10 pt-12 lg:grid-cols-12 lg:gap-12"
                  >
                    <div
                      className={
                        imgUrl
                          ? isEven
                            ? "lg:col-span-6"
                            : "lg:order-2 lg:col-span-6"
                          : "lg:col-span-9"
                      }
                    >
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#071B35] sm:text-[28px]">
                        {field.title}
                      </h3>
                      <p className="mt-3 text-[16px] font-medium text-[#1565C0]">
                        {field.summary}
                      </p>
                      <p className="mt-4 text-[15.5px] leading-[1.78] text-[#475569] whitespace-pre-line">
                        {field.description}
                      </p>
                    </div>
                    {imgUrl && (
                      <div
                        className={
                          isEven
                            ? "lg:col-span-6"
                            : "lg:order-1 lg:col-span-6"
                        }
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[26px] bg-white apple-shadow-soft">
                          <Image
                            src={imgUrl}
                            alt={field.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Company Values */}
      {valueSections.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            {valueSections.map((section) => {
              const items = section.content
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean)
                .map((line) => {
                  const [head, ...rest] = line.split("—");
                  if (rest.length > 0) {
                    return {
                      title: head.trim(),
                      desc: rest.join("—").trim(),
                    };
                  }
                  return { title: line, desc: "" };
                });

              return (
                <div key={section.id}>
                  <Reveal className="max-w-2xl">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                      {section.eyebrow || "Nilai Perusahaan"}
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071B35]">
                      {section.title}
                    </h2>
                  </Reveal>

                  <StaggerGroup className="mt-12 divide-y divide-[#071B35]/10 border-y border-[#071B35]/10">
                    {items.map((item, idx) => (
                      <StaggerItem
                        key={`${section.id}-val-${idx}`}
                        className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center"
                      >
                        <span className="font-display text-sm font-semibold text-[#1565C0] md:col-span-2">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-[#071B35] md:col-span-4">
                          {item.title}
                        </h3>
                        <p className="text-[15.5px] leading-relaxed text-[#64748B] md:col-span-6">
                          {item.desc}
                        </p>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Additional Information */}
      {additionalSections.length > 0 && (
        <section className="bg-[#F5F8FD] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
            {additionalSections.map((section) => (
              <Reveal
                key={section.id}
                className="max-w-4xl border-l-2 border-[#0B3D91] pl-6 sm:pl-8"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                  {section.eyebrow || "Informasi Tambahan"}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#071B35]">
                  {section.title}
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.8] text-[#475569] whitespace-pre-line">
                  {section.content}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Empty state if admin unpublished everything */}
      {profiles.length === 0 && businessFields.length === 0 && (
        <section className="py-28 text-center">
          <div className="mx-auto max-w-lg px-5">
            <h2 className="font-display text-2xl font-semibold text-[#071B35]">
              Informasi Profil Sedang Disiapkan
            </h2>
            <p className="mt-3 text-[#64748B]">
              Belum ada bagian profil yang dipublikasikan. Silakan perbarui
              melalui Dashboard Admin.
            </p>
          </div>
        </section>
      )}

      {/* Soft CTA Footer */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-semibold tracking-[-0.025em] text-[#071B35]">
              Tertarik menjalin komunikasi dengan tim kami?
            </h2>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={buttonStyles({ variant: "primary", size: "lg" })}
              >
                Hubungi Kami
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/galeri"
                className={buttonStyles({ variant: "outline", size: "lg" })}
              >
                Lihat Galeri
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

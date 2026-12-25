"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem, ParallaxFrame } from "@/components/ui/Motion";
import { buttonStyles } from "@/components/ui/Button";
import { buildWhatsAppUrl, sanitizeUrl } from "@/lib/utils";
import type { CompanySettingDTO, GalleryDTO, HomeContentDTO } from "@/types";

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HomeViewProps {
  home: HomeContentDTO;
  featuredGalleries: GalleryDTO[];
  settings: CompanySettingDTO;
}

export function HomeView({
  home,
  featuredGalleries,
  settings,
}: HomeViewProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ["0%", "16%"]);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1.02, 1.1]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.7], [1, 0.2]);

  const heroImg = sanitizeUrl(home.heroImageUrl) || "/images/hero-corporate.jpg";
  const overviewImg =
    sanitizeUrl(home.overviewImageUrl) || "/images/about-office.jpg";
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage
  );

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#071B35] pt-28 pb-16 sm:items-center sm:pb-24 lg:pb-28"
      >
        {/* Parallax Background Image */}
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={heroImg}
            alt={home.companyName}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Refined Navy Readability Overlays */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071B35]/90 via-[#071B35]/58 to-[#071B35]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071B35]/90 via-transparent to-[#071B35]/35"
        />

        {/* Hero Typography */}
        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
        >
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: APPLE_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11.5px] font-medium tracking-[0.14em] text-[#EAF3FF] uppercase backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              {home.heroEyebrow || "Profil Resmi Perusahaan"}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: APPLE_EASE }}
              className="mt-6 font-display text-sm font-semibold tracking-[0.2em] text-[#93C5FD] uppercase sm:text-[15px]"
            >
              {home.companyName}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: APPLE_EASE }}
              className="mt-3 font-display text-[clamp(2.35rem,5.4vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-white"
            >
              {home.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: APPLE_EASE }}
              className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-[#E2E8F0] sm:text-[18px]"
            >
              {home.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: APPLE_EASE }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/profil-bisnis"
                className={buttonStyles({
                  variant: "light",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                {home.primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className={buttonStyles({
                  variant: "ghost",
                  size: "lg",
                  className:
                    "w-full border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white sm:w-auto",
                })}
              >
                {home.secondaryCtaLabel}
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          aria-hidden="true"
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        >
          <span className="text-[10px] font-medium tracking-[0.22em] text-white/55 uppercase">
            Scroll
          </span>
          <div className="h-8 w-[1px] overflow-hidden bg-white/20">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="h-full w-full bg-white/80"
            />
          </div>
        </motion.div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="relative py-24 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                {home.overviewEyebrow || "Tentang Perusahaan"}
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071B35]">
                {home.overviewTitle}
              </h2>
              <p className="mt-6 text-[16px] leading-[1.75] text-[#64748B] whitespace-pre-line">
                {home.overviewContent}
              </p>
              <div className="mt-8">
                <Link
                  href="/profil-bisnis"
                  className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#0B3D91] transition-colors hover:text-[#1565C0]"
                >
                  <span>Baca Profil Lengkap</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <ParallaxFrame
                offset={24}
                className="relative aspect-[16/10] w-full rounded-[28px] bg-[#EAF3FF] apple-shadow sm:rounded-[34px]"
              >
                <Image
                  src={overviewImg}
                  alt="Lingkungan kerja PT SARANA MITRALINDO UTAMA"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EDITORIAL HIGHLIGHTS */}
      <section className="bg-[#F5F8FD] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
              Eksplorasi Perusahaan
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#071B35]">
              Informasi utama yang tertata rapi untuk Anda.
            </h2>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {home.highlights.map((item) => {
              const imgUrl = sanitizeUrl(item.imageUrl);
              return (
                <StaggerItem key={item.id}>
                  <Link
                    href={item.href || "/profil-bisnis"}
                    className="group block focus:outline-none"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[26px] bg-[#EAF3FF] apple-shadow-soft">
                      {imgUrl ? (
                        <Image
                          src={imgUrl}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full bg-gradient-to-br from-[#0B3D91] to-[#1565C0]" />
                      )}
                    </div>
                    <div className="mt-6 flex items-start justify-between gap-4 border-b border-[#071B35]/10 pb-6">
                      <div>
                        <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#1565C0] uppercase">
                          {item.eyebrow}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#071B35] transition-colors group-hover:text-[#0B3D91]">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#64748B]">
                          {item.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3D91]">
                          {item.ctaLabel}
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                      <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0B3D91] shadow-sm transition-all duration-300 group-hover:bg-[#0B3D91] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* FEATURED GALLERY PREVIEW */}
      {featuredGalleries.length > 0 && (
        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
                  Dokumentasi Manufaktur
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071B35]">
                  Sekilas lini produksi & fasilitas.
                </h2>
              </div>
              <Link
                href="/galeri"
                className={buttonStyles({ variant: "secondary", size: "md" })}
              >
                Lihat Semua Galeri
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredGalleries.slice(0, 3).map((item) => (
                <StaggerItem key={item.id}>
                  <Link href="/galeri" className="group block">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#EAF3FF]">
                      <Image
                        src={sanitizeUrl(item.imageUrl) || "/images/mfg-production-line.jpg"}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4">
                      {item.category && (
                        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1565C0] uppercase">
                          {item.category.name}
                        </p>
                      )}
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#071B35] transition-colors group-hover:text-[#0B3D91]">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      {/* CLOSING CTA */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-gradient-to-br from-[#071B35] via-[#0B3D91] to-[#1565C0] px-7 py-16 text-center text-white apple-shadow sm:px-14 sm:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#60A5FA]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#EAF3FF]/15 blur-3xl"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#BFDBFE] uppercase">
                {home.closingEyebrow || "Mulai Percakapan"}
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                {home.closingTitle}
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-[#E2E8F0] sm:text-[17px]">
                {home.closingDescription}
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/contact"
                  className={buttonStyles({
                    variant: "light",
                    size: "lg",
                  })}
                >
                  {home.closingCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "ghost",
                    size: "lg",
                    className:
                      "border border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white",
                  })}
                >
                  Chat WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, ImageOff, X } from "lucide-react";
import { PageEntrance } from "@/components/ui/Motion";
import { cn, sanitizeUrl } from "@/lib/utils";
import type { GalleryCategoryDTO, GalleryDTO } from "@/types";

interface GalleryViewProps {
  galleries: GalleryDTO[];
  categories: GalleryCategoryDTO[];
}

export function GalleryView({ galleries, categories }: GalleryViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedSlug === "all") return galleries;
    return galleries.filter((g) => g.category?.slug === selectedSlug);
  }, [galleries, selectedSlug]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filtered.length]);

  const availableCategories = useMemo(() => {
    const usedSlugs = new Set(
      galleries.map((g) => g.category?.slug).filter(Boolean)
    );
    return categories.filter((c) => usedSlugs.has(c.slug));
  }, [categories, galleries]);

  return (
    <div className="bg-white pt-[72px]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EAF3FF]/65 via-[#F5F8FD] to-white pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <PageEntrance className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
              Dokumentasi Manufaktur
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071B35]">
              Proses produksi, presisi & fasilitas.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-[#64748B]">
              Koleksi dokumentasi lini produksi, kontrol kualitas, otomasi
              perakitan, dan fasilitas manufaktur perusahaan. Klik setiap foto
              untuk melihat detail ukuran penuh.
            </p>
          </PageEntrance>

          {/* Filter Pills */}
          {availableCategories.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedSlug("all");
                  setActiveIndex(null);
                }}
                className={cn(
                  "relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                  selectedSlug === "all"
                    ? "text-white"
                    : "text-[#475569] hover:text-[#0B3D91] bg-white/80 ring-1 ring-[#071B35]/10"
                )}
              >
                {selectedSlug === "all" && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#0B3D91]"
                  />
                )}
                <span className="relative z-10">Semua</span>
              </button>

              {availableCategories.map((cat) => {
                const active = selectedSlug === cat.slug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(cat.slug);
                      setActiveIndex(null);
                    }}
                    className={cn(
                      "relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0B3D91] bg-white/80 ring-1 ring-[#071B35]/10"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-0 rounded-full bg-[#0B3D91]"
                      />
                    )}
                    <span className="relative z-10">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 pb-28 sm:py-16 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[32px] bg-[#F5F8FD] px-6 py-24 text-center">
              <ImageOff className="h-10 w-10 text-[#64748B]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#071B35]">
                Belum Ada Dokumentasi
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#64748B]">
                Administrator dapat mengunggah dokumentasi terbaru melalui menu
                Galeri pada Dashboard Admin.
              </p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((item, idx) => {
                  const isWide = item.isFeatured && idx === 0 && filtered.length >= 4;
                  const imgSrc = sanitizeUrl(item.imageUrl) || "/images/mfg-production-line.jpg";

                  return (
                    <motion.article
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 20, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        "group relative overflow-hidden rounded-[26px] bg-[#EAF3FF]",
                        isWide && "sm:col-span-2 lg:col-span-2"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          "relative block w-full cursor-zoom-in overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D91]",
                          isWide ? "aspect-[16/9]" : "aspect-[4/3]"
                        )}
                        aria-label={`Lihat gambar ${item.title}`}
                      >
                        <Image
                          src={imgSrc}
                          alt={item.title}
                          fill
                          loading={idx < 3 ? "eager" : "lazy"}
                          sizes={
                            isWide
                              ? "(max-width: 1024px) 100vw, 66vw"
                              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          }
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/80 via-[#071B35]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                        <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                          <Expand className="h-4 w-4" />
                        </span>
                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                          {item.category && (
                            <span className="inline-block rounded-full bg-white/18 px-3 py-1 text-[10.5px] font-semibold tracking-[0.12em] text-[#EAF3FF] uppercase backdrop-blur-md">
                              {item.category.name}
                            </span>
                          )}
                          <h2 className="mt-2.5 font-display text-lg font-semibold text-white sm:text-xl">
                            {item.title}
                          </h2>
                          {item.description && (
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </button>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B35]/92 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup lightbox"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(
                      (activeIndex - 1 + filtered.length) % filtered.length
                    );
                  }}
                  aria-label="Gambar sebelumnya"
                  className="absolute left-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/25 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex + 1) % filtered.length);
                  }}
                  aria-label="Gambar berikutnya"
                  className="absolute right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/25 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-[28px] bg-[#0B1E3B] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[#071B35]">
                <Image
                  src={sanitizeUrl(activeItem.imageUrl) || "/images/mfg-production-line.jpg"}
                  alt={activeItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col justify-between gap-3 border-t border-white/10 p-6 sm:flex-row sm:items-end sm:p-7">
                <div>
                  {activeItem.category && (
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
                      {activeItem.category.name}
                    </span>
                  )}
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    {activeItem.title}
                  </h3>
                  {activeItem.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
                      {activeItem.description}
                    </p>
                  )}
                </div>
                <p className="shrink-0 text-xs font-medium text-white/50">
                  {activeIndex + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

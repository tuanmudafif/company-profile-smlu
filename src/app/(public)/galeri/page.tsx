import React from "react";
import type { Metadata } from "next";
import { getGalleries, getGalleryCategories } from "@/lib/data";
import { GalleryView } from "@/components/gallery/GalleryView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Galeri dokumentasi aktivitas, fasilitas, dan visual perusahaan PT SARANA MITRALINDO UTAMA.",
};

export default async function GaleriPage() {
  const [galleriesRes, categoriesRes] = await Promise.all([
    getGalleries({ onlyPublished: true }),
    getGalleryCategories(),
  ]);

  return (
    <GalleryView
      galleries={galleriesRes.data}
      categories={categoriesRes.data}
    />
  );
}

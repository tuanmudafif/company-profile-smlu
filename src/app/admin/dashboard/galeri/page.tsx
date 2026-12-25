import React from "react";
import { getGalleries, getGalleryCategories } from "@/lib/data";
import { GalleryManager } from "@/components/admin/GalleryManager";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const [galleriesRes, categoriesRes] = await Promise.all([
    getGalleries(),
    getGalleryCategories(),
  ]);

  return (
    <GalleryManager
      initialGalleries={galleriesRes.data}
      initialCategories={categoriesRes.data}
      fromDatabase={galleriesRes.fromDatabase}
    />
  );
}

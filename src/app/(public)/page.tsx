import React from "react";
import { getCompanySettings, getGalleries, getHomeContent } from "@/lib/data";
import { HomeView } from "@/components/home/HomeView";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [homeRes, galleriesRes, settingsRes] = await Promise.all([
    getHomeContent(),
    getGalleries({ onlyPublished: true, featuredOnly: true }),
    getCompanySettings(),
  ]);

  return (
    <HomeView
      home={homeRes.data}
      featuredGalleries={galleriesRes.data}
      settings={settingsRes.data}
    />
  );
}

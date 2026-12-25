import React from "react";
import type { Metadata } from "next";
import {
  getBusinessFields,
  getCompanyProfiles,
  getCompanySettings,
} from "@/lib/data";
import { ProfileView } from "@/components/profile/ProfileView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profil Bisnis",
  description:
    "Tentang perusahaan, sejarah, visi, misi, nilai perusahaan, dan bidang usaha PT SARANA MITRALINDO UTAMA.",
};

export default async function ProfilBisnisPage() {
  const [profilesRes, fieldsRes, settingsRes] = await Promise.all([
    getCompanyProfiles({ onlyPublished: true }),
    getBusinessFields({ onlyPublished: true }),
    getCompanySettings(),
  ]);

  return (
    <ProfileView
      profiles={profilesRes.data}
      businessFields={fieldsRes.data}
      companyName={settingsRes.data.companyName}
    />
  );
}

import React from "react";
import { getBusinessFields, getCompanyProfiles } from "@/lib/data";
import { ProfileManager } from "@/components/admin/ProfileManager";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const [profilesRes, fieldsRes] = await Promise.all([
    getCompanyProfiles(),
    getBusinessFields(),
  ]);

  return (
    <ProfileManager
      initialProfiles={profilesRes.data}
      initialFields={fieldsRes.data}
      fromDatabase={profilesRes.fromDatabase && fieldsRes.fromDatabase}
    />
  );
}

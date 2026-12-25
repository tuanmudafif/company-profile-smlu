import React from "react";
import { getCompanySettings } from "@/lib/data";
import { SettingsEditor } from "@/components/admin/SettingsEditor";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const { data, fromDatabase } = await getCompanySettings();
  return <SettingsEditor initialData={data} fromDatabase={fromDatabase} />;
}

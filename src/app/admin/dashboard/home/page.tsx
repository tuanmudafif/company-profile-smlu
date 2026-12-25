import React from "react";
import { getHomeContent } from "@/lib/data";
import { HomeEditor } from "@/components/admin/HomeEditor";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const { data, fromDatabase } = await getHomeContent();
  return <HomeEditor initialData={data} fromDatabase={fromDatabase} />;
}

import React from "react";
import { getContactMessages } from "@/lib/data";
import { ContactMessagesManager } from "@/components/admin/ContactMessagesManager";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const { data, fromDatabase } = await getContactMessages();
  return (
    <ContactMessagesManager
      initialMessages={data}
      fromDatabase={fromDatabase}
    />
  );
}
